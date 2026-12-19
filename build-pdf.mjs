/** Build the book with available code fonts and reject unstable or misnumbered PDFs. */
import { execFileSync, spawnSync } from 'node:child_process';
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('.', import.meta.url));
const pdf = join(cwd, '_build/typst/proglang.pdf');
const preference = ['JuliaMono', 'JuliaMono Nerd Font', 'DejaVu Sans Mono'];

/** Preserve APA title order for the two undated records MyST exports out of order. */
function orderUndatedReferences(source) {
  const file = join(dirname(source), 'main.bib');
  const bib = readFileSync(file, 'utf8');
  const repositories = /^@misc\{course-example-repositories,\r?\n[\s\S]*?^}\r?\n/m.exec(bib);
  const concurrency = /^@misc\{concurrency-scala,/m.exec(bib);
  if (!repositories || !concurrency || repositories.index < concurrency.index) return;
  // Typst assigns undated suffixes in input order, before sorting the bibliography.
  writeFileSync(file, bib.slice(0, concurrency.index) + repositories[0] + '\n' +
    bib.slice(concurrency.index, repositories.index) + bib.slice(repositories.index + repositories[0].length));
}

if (process.argv[2] === '--order-references') {
  orderUndatedReferences(process.argv[3]);
} else {
  process.exitCode = main();
}

/** Use the same font search configuration as the compiler, without naming missing fonts. */
function availableCodeFonts() {
  const families = execFileSync('typst', ['fonts'], { cwd, encoding: 'utf8' });
  const available = new Set(families.trim().split(/\r?\n/));
  const fonts = preference.filter((name) => available.has(name));
  if (!fonts.length) throw new Error(`Typst could not find any code font: ${preference.join(', ')}`);
  return fonts;
}

/** Check the printed footers, which can disagree with the viewer's PDF page labels. */
function verifyPagination() {
  // Crop around the centered US Letter footer (y=729..743), below TOC body text (y<=721).
  const footers = execFileSync('pdftotext', ['-r', '72', '-x', '234', '-y', '724',
    '-W', '144', '-H', '68', '-layout', pdf, '-'], { encoding: 'utf8' }).split('\f');
  if (footers.at(-1) === '') footers.pop(); // Poppler emits a separator after the last page.

  let expected = 1;
  for (const [index, footer] of footers.entries()) {
    const printed = footer.trim();
    if (expected === 1 && printed === '') continue; // Unnumbered front matter.
    if (printed !== String(expected)) {
      throw new Error(`Physical PDF page ${index + 1}: expected printed page ${expected}, found ${printed || 'no footer'}.`);
    }
    expected++;
  }
  if (expected === 1) throw new Error('No numbered PDF pages found.');
  console.log(`PDF pagination verified: printed pages 1–${expected - 1}.`);
}

/** Forward MyST's Typst calls, retaining compiler diagnostics even on successful exits. */
function build(fonts) {
  const shim = mkdtempSync(join(tmpdir(), 'course-typst-'));
  try {
    const diagnostics = join(shim, 'compile.stderr');
    // MyST 1.15 invokes `typst compile` itself and doesn't accept compiler arguments.
    writeFileSync(join(shim, 'typst'), `#!/bin/sh
PATH="$COURSE_TYPST_PATH"
export PATH
if [ "$1" = compile ]; then
  shift
  node "$COURSE_PDF_SCRIPT" --order-references "$1" || exit $?
  typst compile --input "course-code-fonts=$COURSE_CODE_FONTS" "$@" 2>"$COURSE_TYPST_DIAGNOSTICS"
  status=$?
  cat "$COURSE_TYPST_DIAGNOSTICS" >&2
  exit "$status"
fi
exec typst "$@"
`, { mode: 0o700 });
    console.log(`PDF code fonts: ${fonts.join(' → ')}`);
    // Never accept a stale artifact if MyST returns success without compiling.
    rmSync(pdf, { force: true });
    const logPath = join(shim, 'myst.log');
    const logFd = openSync(logPath, 'w');
    let result;
    try {
      result = spawnSync('myst', ['build', '--typst', '--strict', '--ci', '--max-size-webp', '2'], {
        cwd,
        stdio: ['inherit', logFd, logFd],
        env: {
          ...process.env,
          PATH: `${shim}${delimiter}${process.env.PATH}`,
          COURSE_TYPST_PATH: process.env.PATH,
          COURSE_CODE_FONTS: fonts.join('|'),
          COURSE_TYPST_DIAGNOSTICS: diagnostics,
          COURSE_PDF_SCRIPT: fileURLToPath(import.meta.url),
        },
      });
    } finally {
      closeSync(logFd);
    }
    const log = readFileSync(logPath, 'utf8');
    process.stdout.write(log);
    if (result.error) throw result.error;
    if (result.status !== 0) return result.status ?? 1;
    // MyST 1.15 can report errors from its Typst exporter without failing strict mode.
    if (/^(?:⛔|Error:|error:)/m.test(stripVTControlCharacters(log))) {
      throw new Error('MyST reported an error during the Typst export.');
    }

    // Both supported Typst versions can emit a PDF and exit zero without converging.
    const output = stripVTControlCharacters(readFileSync(diagnostics, 'utf8'));
    if (/^warning: (?:layout|document) did not converge\b/im.test(output)) {
      throw new Error('Typst layout did not converge; the generated PDF is not valid for release. Try building with JuliaMono.');
    }
    verifyPagination();
    return 0;
  } finally {
    rmSync(shim, { recursive: true, force: true });
  }
}

/** Build the book or report a single actionable build failure. */
function main() {
  try {
    return build(availableCodeFonts());
  } catch (error) {
    const message = error.code === 'ENOENT' && error.path === 'pdftotext'
      ? 'Install Poppler (pdftotext) to verify printed page numbers.'
      : error.message;
    console.error(`PDF build failed: ${message}`);
    return 1;
  }
}
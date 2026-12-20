/** Build and validate a fresh book PDF before replacing the existing output. */
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('.', import.meta.url));
const pdf = join(cwd, '_build/typst/proglang.pdf');
const preference = ['JuliaMono', 'JuliaMono Nerd Font', 'DejaVu Sans Mono'];

/** Use the same font search configuration as the compiler, without naming missing fonts. */
function availableCodeFonts() {
  const families = execFileSync('typst', ['fonts'], { cwd, encoding: 'utf8' });
  const available = new Set(families.trim().split(/\r?\n/));
  const fonts = preference.filter((name) => available.has(name));
  if (!fonts.length) throw new Error(`Typst could not find any code font: ${preference.join(', ')}`);
  return fonts;
}

/** Check the printed footers, which can disagree with the viewer's PDF page labels. */
function verifyPagination(pdf) {
  // Crop around the centered US Letter footer, excluding the cover's right-aligned byline.
  const footers = execFileSync('pdftotext', ['-r', '72', '-x', '234', '-y', '712',
    '-W', '144', '-H', '80', '-layout', pdf, '-'], { encoding: 'utf8' }).split('\f');
  if (footers.at(-1) === '') footers.pop(); // Poppler emits a separator after the last page.

  let expected = 1;
  for (const [index, footer] of footers.entries()) {
    const printed = footer.trim();
    if (expected === 1 && !/^\d+$/.test(printed)) continue; // Unnumbered front matter.
    if (printed !== String(expected)) {
      throw new Error(`Physical PDF page ${index + 1}: expected printed page ${expected}, found ${printed || 'no footer'}.`);
    }
    expected++;
  }
  if (expected === 1) throw new Error('No numbered PDF pages found.');
  console.log(`PDF pagination verified: printed pages 1–${expected - 1}.`);
}

/** Reject any surviving "Program X.Y:" diagram caption; program listings are not used in these diagrams. */
function verifyFigureLabels(pdf) {
  const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' });
  const stray = text.match(/Program \d+\.\d+:/g) ?? [];
  if (stray.length) throw new Error(`${stray.length} diagram caption(s) still use "Program": ${stray[0]} …`);
  const figures = text.match(/Figure \d+\.\d+:/g)?.length ?? 0;
  if (!figures) throw new Error('No "Figure X.Y:" diagram captions found.');
  console.log(`Diagram captions verified: ${figures} figures, no "Program" labels.`);
}

/** Intercept MyST's compile so only a successful, verified PDF reaches the output path. */
function build(fonts) {
  const shim = mkdtempSync(join(tmpdir(), 'course-typst-'));
  try {
    const diagnostics = join(shim, 'compile.stderr');
    const compileStatus = join(shim, 'compile.status');
    const candidate = join(shim, 'proglang.pdf');
    // MyST 1.15 invokes `typst compile` itself and doesn't accept compiler arguments.
    writeFileSync(join(shim, 'typst'), `#!/bin/sh
PATH="$COURSE_TYPST_PATH"
export PATH
if [ "$1" = compile ]; then
  shift
  (
    set -e
    input="$1"
    dir=$(dirname "$input")
    # Relabel MyST's generated text diagrams without changing the Markdown.
    for f in "$dir"/*.typ; do
      sed 's/supplement: .Program.,/supplement: [Figure],/' "$f" > "$f.tmp"
      mv "$f.tmp" "$f"
    done
    node "${join(cwd, 'patch-typst-chapters.mjs')}" "$input"
    node "${join(cwd, 'patch-typst-index.mjs')}" "$dir"
    typst compile --input "course-code-fonts=$COURSE_CODE_FONTS" "$input" "$COURSE_TYPST_PDF"
  ) 2>"$COURSE_TYPST_DIAGNOSTICS"
  status=$?
  echo "$status" > "$COURSE_TYPST_STATUS"
  cat "$COURSE_TYPST_DIAGNOSTICS" >&2
  exit "$status"
fi
exec typst "$@"
`, { mode: 0o700 });
    console.log(`PDF code fonts: ${fonts.join(' → ')}`);
    const result = spawnSync('myst', ['build', '--typst', '--strict', '--ci'], {
      cwd,
      stdio: 'inherit',
      env: {
        ...process.env,
        PATH: `${shim}${delimiter}${process.env.PATH}`,
        COURSE_TYPST_PATH: process.env.PATH,
        COURSE_CODE_FONTS: fonts.join('|'),
        COURSE_TYPST_DIAGNOSTICS: diagnostics,
        COURSE_TYPST_STATUS: compileStatus,
        COURSE_TYPST_PDF: candidate,
      },
    });
    if (result.error) throw result.error;
    // MyST can log the compiler error but still exit zero.
    const status = existsSync(compileStatus) ? readFileSync(compileStatus, 'utf8').trim() : null;
    if (status !== null && status !== '0') {
      throw new Error(`Typst compile step exited with status ${status}; see diagnostics above.`);
    }
    if (result.status !== 0) return result.status ?? 1;
    if (status === null) throw new Error('MyST did not complete the Typst compile step.');
    const outputFile = statSync(candidate, { throwIfNoEntry: false });
    if (!outputFile?.isFile() || outputFile.size === 0) {
      throw new Error('Typst reported success but did not produce a fresh PDF.');
    }

    // Both supported Typst versions can emit a PDF and exit zero without converging.
    const output = stripVTControlCharacters(readFileSync(diagnostics, 'utf8'));
    if (/^warning: (?:layout|document) did not converge\b/im.test(output)) {
      throw new Error('Typst layout did not converge; the generated PDF is not valid for release. Try building with JuliaMono.');
    }
    verifyFigureLabels(candidate);
    verifyPagination(candidate);
    copyFileSync(candidate, pdf);
    return 0;
  } finally {
    rmSync(shim, { recursive: true, force: true });
  }
}

try {
  process.exitCode = build(availableCodeFonts());
} catch (error) {
  const message = error.code === 'ENOENT' && error.path === 'pdftotext'
    ? 'Install Poppler (pdftotext) to verify printed page numbers.'
    : error.message;
  console.error(`PDF build failed: ${message}`);
  process.exitCode = 1;
}
/** Prepare the MyST plain book export for pdfLaTeX and offline reading. */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = '_build/latex';
const main = `${dir}/proglang.tex`;
const start = String.raw`\begin{document}`;
const setup = String.raw`\usepackage{fvextra}
\usepackage{xurl}
% The title and contents both start at page i. Keep the anchor on the contents.
\AddToHook{cmd/maketitle/before}{\hypersetup{pageanchor=false}}
\AddToHook{cmd/maketitle/after}{\hypersetup{pageanchor=true}}
\RecustomVerbatimEnvironment{verbatim}{Verbatim}{fontsize=\small,breaklines,breakanywhere}
\AtBeginEnvironment{tabular}{\footnotesize\raggedright}
\setlength{\emergencystretch}{3em}
\DeclareUnicodeCharacter{2190}{\ensuremath{\leftarrow}}
\DeclareUnicodeCharacter{2192}{\ensuremath{\rightarrow}}
`;
const template = readFileSync(main, 'utf8');
if (!template.includes(start)) throw new Error('Missing book body');
writeFileSync(main, template.replace(start, setup + start));

/** Walk the parsed chapter in document order, including nested examples. */
function* examples(node) {
  if (node.type === 'code') yield node.value;
  for (const child of node.children ?? []) yield* examples(child);
}

for (const file of readdirSync(dir).filter(name => /^proglang-chapters\..*\.tex$/.test(name))) {
  const slug = file.slice('proglang-'.length, -4);
  const article = JSON.parse(readFileSync(`_build/site/content/${slug}.json`, 'utf8'));
  const blocks = [...examples(article.mdast)];
  const path = `${dir}/${file}`;
  let index = 0;
  // MyST 1.15 inserts spaces before hyphens and TeX escapes inside verbatim.
  const tex = readFileSync(path, 'utf8')
    // Allow long code expressions to wrap at punctuation inside narrow cells.
    .replace(/\\begin\{tabular\}[\s\S]*?\\end\{tabular\}/g, table =>
      table.replace(/\\texttt\{(?:\\.|\{[^{}]*\}|[^{}])*\}/g, code =>
        code.replace(/[(.,?_]/g, '$&\\allowbreak{}')))
    .replaceAll('\\href{/chapters/', '\\href{https://lucproglangcourse.github.io/chapters/')
    .replace(/\\begin\{verbatim\}\n[\s\S]*?\n\\end\{verbatim\}/g,
      () => `\\begin{verbatim}\n${blocks[index++]}\n\\end{verbatim}`);
  if (index !== blocks.length) throw new Error(`Example count mismatch in ${file}`);
  writeFileSync(path, tex);
}

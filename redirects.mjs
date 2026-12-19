/** Preserve published URLs without rebuilding retired pages or replacing live course content. */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = '_build/html';
const chapters = [
  '05-overview', '10-background', '15-ai', '20-imperative', '30-objectoriented',
  '40-functional', '50-representationinterpretation', '60-concurrency', '70-logic',
  '75-otherparadigms', '78-summary', '80-principles', '83-resources', '85-software',
  '90-syllabus',
];
const anchors = {
  overview: { 'bloom-s-taxonomy': 'blooms-taxonomy' },
  imperative: {
    'the-importance-of-constant-space-complexity': 'subsecconstantspace',
    'monitoring-a-program-s-memory-footprint-over-time': 'monitoring-a-programs-memory-footprint-over-time',
  },
  objectoriented: { 'defining-domain-models-in-object-oriented-languages': 'secdomainmodelsoo' },
  functional: { id1: 'examples-1' },
  representationinterpretation: { id1: 'objectives-1', id2: 'syntax-1', id3: 'implementation' },
  concurrency: { id1: 'discussion-1', 'conflicting-design-forces': 'id-conflicting-design-forces' },
  logic: { 'queens-example-in-prolog': 'id-8-queens-example-in-prolog' },
  software: { id1: 'pros-1', id2: 'cons-1' },
};

/** Validate local destinations before publishing a redirect. */
function redirect(name, page, fragments = {}, fallback = '') {
  const html = readFileSync(`${root}${page}index.html`, 'utf8');
  for (const id of [...Object.values(fragments), fallback]) {
    if (id && !html.includes(`id="${id}"`)) throw new Error(`Missing ${page}#${id}`);
  }
  writeRedirect(name, page, fragments, fallback);
}

/** Preserve queries and bookmarks without overwriting a generated course page. */
function writeRedirect(name, page, fragments = {}, fallback = '') {
  const path = `${root}/${name}.html`;
  const marker = '<!doctype html>\n<!-- Generated legacy redirect -->';
  if (existsSync(path) && !readFileSync(path, 'utf8').startsWith(marker)) {
    throw new Error(`Refusing to overwrite ${path}`);
  }
  const target = page + (fallback ? '#' + fallback : '');
  writeFileSync(path, `${marker}
<meta charset="utf-8">
<title>Course notes moved</title>
<script>
const aliases = ${JSON.stringify(fragments)};
const id = location.hash.slice(1) || "${fallback}";
const anchor = Object.hasOwn(aliases, id) ? aliases[id] : id;
location.replace("${page}" + location.search + (anchor ? "#" + anchor : ""));
</script>
<meta http-equiv="refresh" content="0; url=${target}">
<a href="${target}">Continue</a>
`);
}

/** Flat legacy URLs need fragment translation; the earlier MyST URLs already use current IDs. */
function redirectChapter(name, slug) {
  const page = `/chapters/${slug}/`;
  redirect(name, page, anchors[slug]);
  mkdirSync(`${root}/source/${slug}`, { recursive: true });
  redirect(`source/${slug}/index`, page);
}

for (const chapter of chapters) {
  redirectChapter(chapter, chapter.slice(3));
}
redirect('functional', '/chapters/functional/', anchors.functional);
redirect('genindex', '/');
redirect('search', '/');
const issues = 'https://github.com/lucproglangcourse/lucproglangcourse.github.io/issues';
writeRedirect('95-todo', issues);
for (const folder of ['source/todo', 'chapters/todo']) {
  mkdirSync(`${root}/${folder}`, { recursive: true });
  writeRedirect(`${folder}/index`, issues);
}
mkdirSync(`${root}/syllabi`, { recursive: true });
for (const term of ['2017spring', '2018spring', '2018Fall', '2019Fall', '2020Fall',
  '2021Fall', '2022Fall', '2023Fall', '2024Fall', '2025Fall', '2026spring']) {
  // Preserve the flat URL and both former MyST routes without publishing archive content.
  const slug = term.toLowerCase();
  redirect(`syllabi/${term}`, '/chapters/syllabus/', {}, 'syllabus');
  for (const folder of ['source', 'chapters']) {
    const path = `${folder}/syllabi/${slug}`;
    mkdirSync(`${root}/${path}`, { recursive: true });
    redirect(`${path}/index`, '/chapters/syllabus/', {}, 'syllabus');
  }
}
redirect('syllabi/2026FallAndBeyond', '/chapters/syllabus/', {}, 'syllabus');
mkdirSync(`${root}/_static`, { recursive: true });
copyFileSync('chapters/_static/luc-amc.html', `${root}/_static/luc-amc.html`);
writeFileSync(`${root}/CNAME`, 'lucproglangcourse.github.io\n');

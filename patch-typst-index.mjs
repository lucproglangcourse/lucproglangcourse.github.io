import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Matches Typst definition-list letter headings emitted by MyST, e.g.:
// "/ C: CI: ..." or "/ *C*: ..."
const DEF_HEADING_RE = /^\/\s+\*?([A-Za-z0-9])\*?:\s*(.*)$/;
const LINK_RUN_RE =
  /#link\(<index-[^>]+>\)\[[^\]]+\](?:\s*,\s*#link\(<index-[^>]+>\)\[[^\]]+\])*/g;
const SINGLE_LINK_RE = /#link\(<(index-[^>]+)>\)\[[^\]]+\]/g;
const SEE_SPLIT_RE = /\b(See(?:\s+also)?\s+#link\(<[^>]+>\)\[[^\]]+\].*)$/;

const TYPST_HELPER = `#let idx-pages(..labels) = context {
  let seen = ()
  let items = ()
  for lbl in labels.pos() {
    let locs = query(lbl)
    if locs.len() > 0 {
      let pg = counter(page).at(locs.first().location()).first()
      if not seen.contains(pg) {
        seen.push(pg)
        items.push(link(lbl)[#pg])
      }
    }
  }
  items.join(", ")
}
`;

function rewritePageLinks(segment) {
  return segment.replace(LINK_RUN_RE, (run) => {
    const labels = [...run.matchAll(SINGLE_LINK_RE)].map((m) => `<${m[1]}>`);
    return `#idx-pages(${labels.join(", ")})`;
  });
}

function rewriteEntryLine(line) {
  const seeMatch = line.match(SEE_SPLIT_RE);
  if (seeMatch) {
    const idx = seeMatch.index;
    const beforeSee = rewritePageLinks(line.slice(0, idx));
    const seeTail = line.slice(idx);
    return `${beforeSee}${seeTail}`;
  }
  return rewritePageLinks(line);
}

export function patchTypstIndex(typstDir = "_build/typst") {
  if (!existsSync(typstDir)) return;

  const indexFiles = readdirSync(typstDir).filter((f) =>
    f.endsWith("bookindex.typ")
  );

  for (const file of indexFiles) {
    const targetPath = join(typstDir, file);
    const text = readFileSync(targetPath, "utf8");
    if (text.includes("#let idx-pages(")) continue;

    const lines = text.split(/\r?\n/).flatMap((line) => {
      const headMatch = line.match(DEF_HEADING_RE);
      if (headMatch) {
        const [, letter, rest] = headMatch;
        const tag = `<index-heading-${letter.toLowerCase()}>`;
        const headingLine = `#strong[${letter}] ${tag}`;
        return rest.trim()
          ? ["", headingLine, "", rewriteEntryLine(rest)]
          : ["", headingLine, ""];
      }
      return [rewriteEntryLine(line)];
    });

    const insertAt = lines[0]?.startsWith("#import") ? 1 : 0;
    lines.splice(insertAt, 0, `\n${TYPST_HELPER}`);
    writeFileSync(targetPath, lines.join("\n"), "utf8");
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  patchTypstIndex(process.argv[2] ?? "_build/typst");
}

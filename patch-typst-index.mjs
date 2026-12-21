import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HEADING_RE = /^\/ ([A-Za-z0-9]):\s*(.*)$/;
// Exclude <index-heading-*> so `See #link(<index-heading-d>)[dependency injection]` keeps its label text!
const LINK_RUN_RE =
  /#link\(<index-(?!heading-)[^>]+>\)\[[^\]]+\](?:\s*,\s*#link\(<index-(?!heading-)[^>]+>\)\[[^\]]+\])*/g;
const SINGLE_LINK_RE = /#link\(<(index-(?!heading-)[^>]+)>\)\[[^\]]+\]/g;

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

function replaceLinksWithPages(line) {
  return line.replace(LINK_RUN_RE, (run) => {
    const labels = [...run.matchAll(SINGLE_LINK_RE)].map((m) => `<${m[1]}>`);
    return `#idx-pages(${labels.join(", ")})`;
  });
}

function cmpCaseInsensitive(a, b) {
  return a.localeCompare(b, "en", { sensitivity: "base" });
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

    const rawLines = text.split(/\r?\n/);
    const preamble = [];
    /** @type {Map<string, Array<{ head: string, rest: string, children: string[] }>>} */
    const groups = new Map();
    let currentGroup = null;
    let currentEntry = null;

    for (const rawLine of rawLines) {
      const headMatch = rawLine.match(HEADING_RE);
      if (headMatch) {
        const letter = headMatch[1].toUpperCase();
        if (!groups.has(letter)) groups.set(letter, []);
        currentGroup = groups.get(letter);

        const body = replaceLinksWithPages(headMatch[2].trim());
        const colonIdx = body.indexOf(":");
        const head = colonIdx >= 0 ? body.slice(0, colonIdx).trim() : body;
        const rest = colonIdx >= 0 ? body.slice(colonIdx + 1).trim() : "";

        currentEntry = { head, rest, children: [] };
        currentGroup.push(currentEntry);
        continue;
      }

      if (!currentGroup) {
        preamble.push(rawLine);
        continue;
      }

      const trimmed = rawLine.trim();
      if (!trimmed) continue;

      if (trimmed.startsWith("-") && currentEntry) {
        currentEntry.children.push(replaceLinksWithPages(trimmed));
      } else {
        const body = replaceLinksWithPages(trimmed);
        const colonIdx = body.indexOf(":");
        const head = colonIdx >= 0 ? body.slice(0, colonIdx).trim() : body;
        const rest = colonIdx >= 0 ? body.slice(colonIdx + 1).trim() : "";

        currentEntry = { head, rest, children: [] };
        currentGroup.push(currentEntry);
      }
    }

    const sortedLetters = [...groups.keys()].sort(cmpCaseInsensitive);
    const bodyLines = [];

    for (const letter of sortedLetters) {
      const rawEntries = groups.get(letter);

      for (const e of rawEntries) {
        if (e.rest.length === 0 && e.children.length === 0) {
          console.warn(
            `Index warning (${file}): "${e.head}" has no page numbers or sub-entries.`
          );
        }
      }

      const entries = rawEntries
        .filter((e) => e.rest.length > 0 || e.children.length > 0)
        .sort((a, b) => cmpCaseInsensitive(a.head, b.head));

      if (entries.length === 0) continue;

      entries.forEach((entry, idx) => {
        entry.children.sort(cmpCaseInsensitive);
        const formatted = entry.rest
          ? `${entry.head}: ${entry.rest}`
          : `${entry.head}:`;

        if (idx === 0) {
          bodyLines.push(
            `/ ${letter}: ${formatted} <index-heading-${letter.toLowerCase()}>`
          );
        } else {
          bodyLines.push("");
          bodyLines.push(`  ${formatted}`);
        }

        for (const child of entry.children) {
          bodyLines.push("");
          bodyLines.push(`    ${child}`);
        }
      });

      bodyLines.push("");
    }

    const insertAt = preamble[0]?.startsWith("#import") ? 1 : 0;
    preamble.splice(insertAt, 0, `\n${TYPST_HELPER}`);

    writeFileSync(
      targetPath,
      [...preamble, ...bodyLines].join("\n") + "\n",
      "utf8"
    );
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  patchTypstIndex(process.argv[2] ?? "_build/typst");
}

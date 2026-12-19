# Programming Language Paradigms in Scala 3: Designing Reliable, Testable, and Scalable Systems

Open textbook and lecture notes for [COMP 371/471: Programming Languages](https://catalog.luc.edu/course-descriptions/comp/) in the [Department of Computer Science](https://www.luc.edu/cs/) at [Loyola University Chicago](https://www.luc.edu/).
This version of the course is normally taught by [Konstantin Läufer](https://laufer.cs.luc.edu/) and focuses on the functional and concurrent programming paradigms with projects mostly in Scala 3.

[Read the course notes](https://lucproglangcourse.github.io/) · [Download the latest PDF](https://github.com/lucproglangcourse/lucproglangcourse.github.io/releases/latest/download/proglang.pdf)

> [!NOTE]
> These notes are still being written, so expect a few rough edges.

## Build locally

Use Node.js 24, Make and the standalone MyST CLI. The first build downloads templates.
For the PDF on macOS or Linux, put Typst and Poppler's `pdftotext` on `PATH` (CI uses Typst 0.14.2). No TeX installation is needed.

```sh
npm install --global mystmd@1.15.0
make html
make pdf
```

The static site is in `_build/html/` and the book is in `_build/typst/proglang.pdf`.
Run `make site` for a strict content check without starting the temporary HTML server.

The PDF build uses the code fonts Typst can see, in this order: **JuliaMono → JuliaMono Nerd Font → DejaVu Sans Mono**. Install JuliaMono as a system font or point `TYPST_FONT_PATHS` at its `.ttf` directory. Run `typst fonts` to check discovery. CI installs JuliaMono 0.061 and verifies that the release PDF embeds it.

## Edit the notes

Edit `chapters/index.md` and the numbered Markdown chapters under `chapters/`.
The site and book follow filename order in `myst.yml`. The book opens with
`preface.md`. The site and book include only the current sample syllabus.
Historical syllabi remain in `chapters/syllabi/` and are not published in either format.
Track proposed changes in [GitHub Issues](https://github.com/lucproglangcourse/lucproglangcourse.github.io/issues) and link to the relevant chapter.

`redirects.mjs` checks legacy destinations and copies the standalone presentation.
`build-pdf.mjs` supplies the code fonts to MyST's Typst export and rejects layout nonconvergence or incorrect printed page numbers.

Pull requests build both formats in independent workflows. Pushes to `main` and tags matching `v*` publish the website even if the PDF build fails. Only pushed version tags publish `proglang.pdf` to GitHub Releases.

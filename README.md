# Welcome to COMP 371/471

Lecture notes for [COMP 371/471: Theory (and Practice) of Programming Languages](https://catalog.luc.edu/course-descriptions/comp/) at [Loyola University Chicago's](http://luc.edu) [Computer Science Department](http://luc.edu/cs).
This version of the course is normally taught by [Konstantin Läufer](https://laufer.cs.luc.edu/) and focuses on the functional and concurrent programming paradigms with projects mostly in Scala.

[Read the course notes](https://lucproglangcourse.github.io/) · [Download the latest PDF](https://github.com/lucproglangcourse/lucproglangcourse.github.io/releases/latest/download/proglang.pdf)

> [!NOTE]
> These notes are still being written, so expect a few rough edges.

## Build locally

Use Node.js 24, Make and the standalone MyST CLI. The first build downloads templates.
For the PDF, install TeX Live with latexmk (CI uses the full 2026 distribution).

```sh
npm install --global mystmd@1.15.0
make html
make latexpdf
```

The static site is in `_build/html/` and the book is in `_build/latex/proglang.pdf`.
Run `make site` for a strict content check without starting the temporary HTML server.
Run `make latex` to prepare the TeX files without compiling the PDF.

## Edit the notes

Edit `chapters/index.md` and the numbered Markdown chapters under `chapters/`.
The site and book follow filename order in `myst.yml`. The book opens with
`preface.md` and includes the current syllabus. Previous syllabi appear on
the website only. Track proposed changes in [GitHub Issues](https://github.com/lucproglangcourse/lucproglangcourse.github.io/issues) and link to the relevant chapter.

`redirects.mjs` checks legacy destinations and copies the standalone presentation.
`book.mjs` uses the parsed site content to preserve code in the TeX export and
makes chapter links usable from the downloaded PDF.

Pull requests build both formats. Pushes to `main` and tags matching `v*` publish
the website. Version tags also publish `proglang.pdf` to GitHub Releases.

# PDF book template

Adapted from the Formal Methods course's template, based on the MIT-licensed MyST `plain_typst_book` at upstream commit `031d1bd7f930719979f994858cf0f71a85e570a5`. See `LICENSE` and the upstream repository in `template.yml`.

`build-pdf.mjs` passes the installed code fonts to the template in priority order. Direct Typst compilation defaults to the bundled DejaVu Sans Mono. The template also renders the preface without chapter numbering so Overview starts at Chapter 1 in both formats.
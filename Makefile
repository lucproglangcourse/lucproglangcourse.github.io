# Both exports use the same MyST project and parsed code examples.
MYST = myst build --strict --ci --max-size-webp 2

.PHONY: all site html latex latexpdf
all: html latexpdf

site:
	$(MYST) --site

html: site
	$(MYST) --html
	node redirects.mjs

latex: site
	$(MYST) --tex
	node book.mjs

latexpdf: latex
	latexmk -cd -pdf -interaction=nonstopmode -halt-on-error _build/latex/proglang.tex

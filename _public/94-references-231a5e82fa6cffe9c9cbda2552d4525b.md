---
numbering:
  title: false
  # MyST would otherwise restart the next numbered chapter at 1.
  heading_1:
    continue: true
---

(chapter-references)=

# References

```{div}
:class: course-references-intro

This bibliography collects works cited in the textbook, including all selections from the **Further reading** sections and significant online resources referenced in the main chapters. Each chapter's **Further reading** section explains where to start and how each source connects to that chapter.

```

<!-- MyST collects these keys before filtering the no-pdf block, so both exports
     use the same records from chapters/refs.bib. -->
+++ {"no-pdf": true}

```{div}
:class: hidden

[@abelson1996sicp; @acm2018ethics; @aho2006compilers; @async-programming-video; @benchmarks-game; @bender2021; @blackheath2016frp; @bratko2011prolog; @cardelli1985types; @cats-docs; @cats-effect-docs; @chiusano2014fpis; @concurrency-scala; @cook2012proposal; @core-logic; @course-example-repositories; @davis2023; @droste-library; @elm-lang; @fowler2006ci; @fowler2010dsl; @fowler2014selftesting; @fowler2018refactoring; @fs2-docs; @gamma1994gof; @gibbons2003origami; @gibbons2009iterator; @goetz2006jcip; @haskell-org; @java-concurrent-api; @kazman1994quality; @knuth1997taocp; @laufer-amc-stfp; @laufer2017cder; @lea1999cpj; @lipovaca2011lyah; @luc-fm-testing; @maclennan1999principles; @mainargs-repo; @martin2008cleancode; @martin2017cleanarch; @milewski2018ctfp; @minikanren; @mogensen2017compilers; @munit-docs; @nist2023airmf; @odersky-scala-style; @odersky2021pis; @ox-docs; @parboiled2-repo; @parr2013antlr; @pearce2022; @pierce2002tapl; @playws-explorations-scala; @reactivex-docs; @scala3-book; @scalacheck-docs; @scalaworkshop-luc; @sebesta2019cpl; @seradio-12-concurrency; @seradio-19-concurrency; @seradio-29-concurrency; @seradio-108-spj; @seradio-348-terrell; @sterling1994prolog; @swi-prolog-clpfd; @swi-prolog-manual; @swish-prolog; @thiruvathukal-ds-concurrency; @thiruvathukal2000hpjpc; @thoughtworks-radar; @unesco2023genai; @vaithilingam2022; @vanroy2004ctm; @vanroy2009paradigms; @warski2014thincake; @winskel1993semantics; @zio-docs]
```

+++

```{raw:typst}
#{
  show bibliography: set text(8pt)
  bibliography("main.bib", title: none, style: "apa", full: true)
}
```

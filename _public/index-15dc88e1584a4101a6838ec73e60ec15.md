---
subtitle: Designing Reliable, Testable, and Scalable Systems
numbering:
  title: false
---

# Programming Language Paradigms in Scala 3

<!-- Start of PDF preface excerpt -->

*Welcome! Willkumme! ¡Bienvenidos/as! Benvenuti/e!*

**Why do programming languages look so different—and how does a paradigm shape the way we think about a problem?**

This open textbook introduces programming language paradigms, program representation and interpretation, and concurrent programming as practical tools for software engineers. You'll trace how the same problem evolves across imperative, object-oriented, functional, and concurrent designs, look under the hood at operational semantics and type systems, and practice using AI assistants critically against explicit specifications and external oracles.

The book grew out of [COMP 371/471: Programming Languages](https://catalog.luc.edu/search/?search=comp+371) in the [Department of Computer Science](https://www.luc.edu/cs/) at [Loyola University Chicago](https://www.luc.edu/). It is written for advanced undergraduate and graduate students, practicing software engineers, and independent learners with a background in imperative and object-oriented programming.

```{tip}
**Spring 2027 Edition.** This open textbook is continuously updated. Contributions, corrections, and suggestions are welcome.
Please submit [issues](https://github.com/lucproglangcourse/lucproglangcourse.github.io/issues)
and [pull requests](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pulls).
```

## Why study programming languages?

**Knowing one language lets you build software. Knowing several paradigms changes how you see the problem.**

There are several reasons to study programming languages deeply:

- **Thinking in paradigms:** Knowing multiple programming *paradigms* helps you frame more problems in cleaner, more reliable ways.
- **Choosing better abstractions:** Knowing multiple *languages* helps you pick designs that satisfy nonfunctional requirements such as testability, safety, and constant-space scalability.
- **Looking under the hood:** Understanding abstract syntax, operational semantics, and type systems demystifies compilers, interpreters, and runtimes.
- **Working critically with AI:** Generating plausible code and verifying that it matches a specification without *requirement drift* or *paradigm drift* are different skills—and strong paradigm literacy is what lets you tell them apart.

### What you'll explore

- **Single-problem evolution across paradigms.** Follow a concrete sliding-window stream processor from an imperative script, through a testable object-oriented refactoring, to a pure lazy functional pipeline and concurrent multi-producer designs.
- **Software engineering and AI-assisted programming.** Treat specifications, tests, and static types as external oracles that anchor correctness.
- **Program representation and interpretation.** Connect grammars, abstract syntax trees, structured operational semantics (SOS), and type systems directly to working interpreter code.
- **Concurrency, logic, and other paradigms.** Contrast shared-memory locking, lock-free immutable updates, single-owner confinement, futures, Prolog/constraint solvers, and reactive/dataflow models.

### How we use languages and tools

**Scala 3.9.0 LTS** is our primary implementation language because it spans imperative, object-oriented, functional, and concurrent styles within one statically typed language. Throughout the chapters, we refer to this target simply as **Scala** (or **Scala 3** when contrasting with earlier versions), reserving exact version details for the [resources](83-resources.md) and [software](85-software.md) appendices.

Early chapters include optional Python and Java bridges to connect with prior coursework, and later chapters use paradigm-defining languages such as Prolog, SQL, and AspectJ where they illuminate ideas best.

### Where to begin

- Start with {ref}`chapter-overview` for the learning outcomes, course outline, and Bloom's taxonomy mapping.
- Revisit {ref}`chapter-summary` to compare paradigms side by side and see how they combine in practice.
- See {ref}`appendix-software` for cloud (Scastie, GitHub Codespaces) and local Scala setup options.
- Consult {ref}`appendix-syllabus` for the detailed weekly outline and course policies.

## Build status and repository

Latest version

: {course-version}`Unknown`

Build status

: [GitHub Actions](https://github.com/lucproglangcourse/lucproglangcourse.github.io/actions)

+++ {"no-pdf": true}

[![HTML build](https://github.com/lucproglangcourse/lucproglangcourse.github.io/actions/workflows/main.yml/badge.svg)](https://github.com/lucproglangcourse/lucproglangcourse.github.io/actions/workflows/main.yml)
[![PDF build](https://github.com/lucproglangcourse/lucproglangcourse.github.io/actions/workflows/pdf.yml/badge.svg)](https://github.com/lucproglangcourse/lucproglangcourse.github.io/actions/workflows/pdf.yml)

+++

Repository

: [github.com/lucproglangcourse/lucproglangcourse.github.io](https://github.com/lucproglangcourse/lucproglangcourse.github.io)

Releases

: The latest PDF is available at
  [GitHub Releases](https://github.com/lucproglangcourse/lucproglangcourse.github.io/releases/latest/download/proglang.pdf)

## AI Disclosure

This book combines original writing and programming with strategic use of AI assistants via intentional prompting. AI assistance is not a verification step; examples are checked against compilers, build configurations, and tests so readers can reproduce the corresponding results.

We may also share selected prompts and analyses; see [related work on ChatGPT and systems programming](https://figshare.com/articles/preprint/Conversations_with_ChatGPT_about_C_Programming_An_Ongoing_Study/22257274). If you spot an error in the book or an example, please [open an issue](https://github.com/lucproglangcourse/lucproglangcourse.github.io/issues).

## Reusing these materials

Original textbook content, code examples, and build infrastructure in this repository are made available under the [MIT License](https://opensource.org/license/mit). Third-party materials retain their respective licenses.

### How to cite this book

Läufer, Konstantin. *Programming Language Paradigms in Scala 3: Designing Reliable, Testable, and Scalable Systems*. Spring 2027 edition. Figshare, December 2026.

<!-- Keep the DOI as text so MyST does not attempt to fetch external citation metadata during builds. -->
DOI: `10.6084/m9.figshare.35388376` · [Figshare record](https://figshare.com/articles/book/Programming_Language_Paradigms_in_Scala_3_Designing_Reliable_Testable_and_Scalable_Systems/35388376)

```bibtex
@book{laufer2026proglang,
  author  = {Läufer, Konstantin},
  title   = {Programming Language Paradigms in Scala 3: Designing Reliable, Testable, and Scalable Systems},
  edition = {Spring 2027},
  year    = {2026},
  month   = dec,
  doi     = {10.6084/m9.figshare.35388376},
  url     = {https://doi.org/10.6084/m9.figshare.35388376}
}
```

For updates, see the [online edition](https://lucproglangcourse.github.io/).

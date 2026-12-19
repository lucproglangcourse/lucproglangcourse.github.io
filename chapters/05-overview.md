(chapter-overview)=
# Overview

Suppose you write a program to report the most frequent words in a sliding window over a live text stream. On every small test file, the program produces the exact right counts. Then you point it at a multi-gigabyte log stream and it crashes with an out-of-memory error—because the implementation quietly buffered the entire input or retained every past window in memory.

Nothing was wrong with the program's *functional* output on small inputs. The failure came from how the design handled state, evaluation order, and resource bounds. Programming paradigms exist precisely to give us different mental models and language mechanisms for structuring computation so that **correctness**, **testability**, **maintainability**, and **constant-space scalability** are designed in rather than bolted on afterward.

In this chapter, we set out the course's learning outcomes, introductory resources, high-level roadmap, and Bloom's taxonomy mapping.

## Key learning outcomes

We deliberately chose the learning outcomes for this course to complement other courses in your computer science or software engineering curriculum. Upon entering this course, you are already familiar with imperative and object-oriented programming in languages such as Java, C++, C#, or Python, as well as basic machine architecture and memory management.

In this course, we pursue two overarching learning outcomes and three more specific ones:

- an overview of programming paradigms (see [](10-background.md), [](75-otherparadigms.md))
- an understanding of the programming language design space (see [](10-background.md), [](80-principles.md))
- proficiency in functional programming (see [](40-functional.md))
- an understanding of program representation and interpretation/execution (see [](50-representationinterpretation.md))
- basic competence in concurrent programming (see [](60-concurrency.md))

Across the semester, we revisit the same sliding-window stream problem in each paradigm so you can compare trade-offs directly rather than in the abstract. Because modern hardware is ubiquitously multi-core—from phones to cloud servers—we pay particular attention to how de-emphasizing mutable state in functional programming pairs naturally with structured concurrency. We also "look under the hood" by representing programs as data structures and writing interpreters that execute them directly from formal operational semantics.

## Resources

For paradigm-specific reading lists and recommended texts, see [](83-resources.md).

You might also find the following general resources useful as starting points:

- Presentation by Martin Odersky: Scala with Style [(YouTube)](http://www.youtube.com/watch?v=kkTFx3-duc8)
- Interview with Simon Peyton-Jones on Functional Programming and Haskell [(SE Radio audio podcast)](http://www.se-radio.net/episode-108-simon-peyton-jones-on-functional-programming-and-haskell)
- Presentation by Läufer, Thiruvathukal, and Kaylor: The Promise of Statically Typed Functional Programming [(visual presentation)](https://lucproglangcourse.github.io/_static/luc-amc.html)

The presentation covers three main arguments: the promise of statically typed functional programming for program correctness; the broader context of modern multi-core hardware and cloud computing; and a comparison of languages (Scala, Haskell, Clojure) in this light.

## Course outline

We begin with software engineering context and AI-assisted programming, then study the imperative, object-oriented, and functional paradigms. Along the way, we examine how language features and design choices affect correctness, testability, and resource consumption.

We then look under the hood at program representation and interpretation before exploring concurrent, logic, and other programming paradigms.

The [detailed weekly outline](#detailed-course-outline) is in the Course Syllabus appendix.

## Bloom's taxonomy

The letters refer to the successive levels of learning from the cognitive domain of [Bloom's taxonomy](https://en.wikipedia.org/wiki/Bloom's_taxonomy#Cognitive):

- K: know/remember the term
- C: comprehend/understand the concept
- A: apply the technique
- analyze/evaluate/create (advanced levels)

```{list-table} Learning outcomes mapped to Bloom levels
:header-rows: 1

* - Learning outcome
  - Bloom level(s)
* - Overview of programming paradigms
  - K, C
* - Understanding of the PL design space
  - K, C
* - Proficiency in functional programming
  - C, A
* - Understanding of program representation and interpretation
  - C, A
* - Basic competence in concurrent programming
  - C, A
```

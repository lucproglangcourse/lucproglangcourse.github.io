# Overview

In this chapter, we provide an outline of the course, along with a brief motivation and key learning outcomes.

## Course Information

- [COMP 371/471 course descriptions](https://catalog.luc.edu/course-descriptions/comp/)
- [Department of Computer Science](http://luc.edu/cs)
- [Loyola University Chicago](http://luc.edu)

## Motivation

There are a number of reasons why you would want to study programming languages. To name a few:

- Knowing several programming *paradigms* will help you think about more problems in better ways.
- Knowing several programming *languages* will help you implement your solutions in better ways.
- The subject matter is exciting and intellectually challenging.
- Increasing numbers of local, national, and global employers love it!

## Key learning outcomes

We deliberately chose the learning outcomes for this course to complement other courses in your computer science or software engineering curriculum. Upon entering this course, you will already be familiar with the imperative and object-oriented paradigms, coming from languages such as Java, C++, C#, or Python. Most likely, you will also be familiar with basic machine architecture and memory management using C or C++.

In this course, we will pursue two overarching learning outcomes and three more specific ones:

- an overview of programming paradigms (see [](10-background.md), [](75-otherparadigms.md))
- an understanding of the programming language design space (see [](10-background.md), [](80-principles.md))
- proficiency in functional programming (see [](40-functional.md))
- an understanding of program representation and interpretation/execution (see [](50-representationinterpretation.md))
- basic competence in concurrent programming (see [](60-concurrency.md))

Given the widespread availability in multi-core hardware ranging from mobile devices to enterprise servers, there is a growing interest in programming paradigms and techniques that will take advantage of this hardware. Functional programming, which de-emphasizes mutable state, in conjunction with suitable concurrency constructs, is particularly useful. We will also "look under the hood" by studying how to represent programs and interpret, execute, or otherwise process those representations.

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

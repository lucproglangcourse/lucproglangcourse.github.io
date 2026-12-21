(chapter-overview)=
# Overview

```{index}
single: sliding window
single: sliding queue
single: queue; sliding
single: constant-space scalability
single: scalability; constant-space
```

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

We begin with the [software engineering context](10-background.md): what we expect from software and how language and paradigm choices help us meet those expectations. We then turn to [AI-assisted programming](15-ai.md), before studying any one paradigm in depth. The order matters: from the first implementation onward, we want to treat AI-generated code as a candidate to evaluate, not an answer to accept. We check it against the requirements, test boundary cases, and reason about what the tests alone cannot establish, such as whether memory use stays bounded as a stream grows.

The [imperative](20-imperative.md), [object-oriented](30-objectoriented.md), and [functional](40-functional.md) chapters give us a common problem on which to practice that evaluation. In the sliding-window example, we compare explicit updates to mutable state, encapsulation of that state behind an interface, and transformations that return new state rather than changing it in place. Holding the problem fixed lets us see how each design affects correctness, testability, maintainability, and resource consumption.

Once we have compared ways of writing programs, we look under the hood in [](50-representationinterpretation.md). We represent programs as data and use formal rules for their behavior to guide the construction of interpreters. This shift from using language constructs to explaining how they execute gives us a more precise basis for reasoning about program behavior.

We then broaden the comparison. [Concurrency](60-concurrency.md) asks how to coordinate computations that make progress independently, while [logic programming](70-logic.md) asks how to state relations and let the language search for solutions. After surveying [other paradigms](75-otherparadigms.md), we bring these perspectives together in the [summary](78-summary.md) to ask which paradigm, or combination of paradigms, fits a given problem and its requirements.

The [detailed weekly outline](90-syllabus.md#detailed-course-outline) is in the Course Syllabus appendix.

The roadmap describes what we study and in what order. The taxonomy below describes what you should be able to do with that material.

## Bloom's taxonomy

```{index}
single: Bloom's taxonomy
```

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

## Where we go next

In [](10-background.md), we start with the distinction illustrated by the opening example: getting the right word counts on a small input is not the same as meeting a memory bound on a live stream. We use that distinction to introduce software requirements and develop criteria for comparing the designs in the chapters that follow.

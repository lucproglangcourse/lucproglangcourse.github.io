# Context and Background

In this chapter, we establish a practical context and provide some background information for the study of programming languages.

:::{note}
**Key terms used in this chapter:**

- *Functional requirement (FR)*: a specification of what the system must do — the mapping from inputs to outputs or observable behaviours.
- *Nonfunctional requirement (NFR)*: a quality attribute of the system itself, such as testability, performance, reliability, or maintainability.
- *Refactoring*: improving the internal structure of code without changing its external behaviour. Refactoring improves NFRs such as maintainability and testability.
- *Continuous integration (CI)*: the practice of automatically building and testing the system each time code is committed, catching integration errors early.
- *Programming paradigm*: a fundamental style of programming that reflects a model of computation. Different paradigms provide different abstractions; see the [](#programming-language-history-and-paradigms) section below.
:::

## Software requirements

In most cases, we develop software to provide some form of value:

- learn a language, library, framework, platform, technique, or tool
  (see also the [ThoughtWorks Technology Radar](https://www.thoughtworks.com/radar))
- solve a problem
- produce an asset

There is usually some tension among these three activities.

Requirements fall into two broad categories: **functional requirements (FRs)** and **nonfunctional requirements (NFRs)**.

A *functional requirement* specifies what the system must do—either as an input–output mapping `y = f(x)` for a batch computation, or as an observable sequence of responses for an interactive or event-based system. Functional requirements define correctness: given valid inputs, does the system produce the right outputs or behaviors?

A *nonfunctional requirement* specifies a quality attribute of `f` itself or of how it executes:

- **Testability** is often the most foundational NFR because it enables us to verify automatically whether functional requirements are met. Designing for testability—for example, separating I/O from core domain logic—frequently yields a cleaner, more modular architecture as a side effect.
- **Performance and scalability** capture how latency, throughput, and memory usage behave under load and as input size $n$ grows (for instance, asymptotic time and space complexity, including whether live working storage remains bounded).
- **Reliability** describes how predictably the system behaves across edge cases, invalid inputs, and concurrent schedules without crashing or corrupting state.
- **Maintainability** reflects how easily engineers can understand, modify, and extend the codebase without introducing regressions.

In practice, requirements are not static documents; they raise recurring process questions—how requirements evolve across the development lifecycle, how much big upfront design (BUFD) to trade off against a minimum viable product (MVP), and how automated testing and refactoring keep a codebase aligned with both FRs and NFRs as it grows.

Kazman and Bass (1994) compare six architectural design operations against eight software quality factors. A `+` marks a proposed benefit, `−` marks a proposed cost, and `+/−` marks an effect that can go either way; a blank means no significant predictable effect is asserted. For example, abstraction can improve modifiability while costing performance, and replication can improve reliability while making modification harder. These are context-dependent trade-offs, not guarantees. The book's later scorecards ask related questions about testability and constant-space scalability, neither of which is a column in this matrix.

:::{figure} images/KazmanQualityFactors.png
:align: center
:alt: Matrix of six architectural design operations by eight quality factors. Abstraction helps modifiability but can hurt performance; replication helps reliability but can hurt modifiability.

Quality factors versus design operations, adapted from Table 2 in Kazman and Bass (1994).
:::

**Static and dynamic qualities.** Maintainability concerns the structure of the program; latency, throughput, and peak memory concern its behavior under a workload. Some qualities span both perspectives: reliability is about what happens in execution, but a compiler can rule out some execution failures before the program runs. Conversely, a load test measures a dynamic property for the workloads tested; it does not prove a bound for all inputs. Whether a property concerns execution is a different question from when or how we check it.

Language features help us meet NFRs without guaranteeing them outright. A type checker can reject incompatible arguments before execution and help us find callers affected by an interface change. A runtime bounds check prevents an invalid memory access by rejecting the operation; it does not make the index correct. A return type such as `Either` can make expected failures explicit, but callers still need a recovery policy. Keeping I/O out of a pure transformation makes it easier to test; it does not make the transformation correct or cheap to run.

Chapters 4–10 return to four design forces: **testability**, **reliability**, **maintainability**, and **constant-space scalability**. The last asks whether the amount of *live working storage* stays bounded as input grows, stating what is held fixed (for example, window capacity) and what is counted (for example, buffered input or retained output). Each chapter asks what its techniques guarantee, what they merely make easier, and what evidence we still need. Chapter [](50-representationinterpretation.md) takes up the distinction between type checks, memory safety, and runtime resource bounds.

## Overview of a lightweight development process

A successful development process usually comprises these minimal elements:

- [automated regression testing](https://martinfowler.com/bliki/SelfTestingCode.html)

  - tests represent expectations of how the software should behave

  - when expressed as code, these are

    - fun to produce (like other coding)
    - convenient to run frequently

  - fix system-under-test (SUT) (not tests themselves) until tests pass

  - retest every time

    - a bug is fixed
    - a feature is added
    - the code is refactored

- [refactoring](https://www.refactoring.com/)

  - improve the quality of the code without changing its behavior

    - macro level: nonfunctional requirements (quality factors)
    - micro level: [code smells](https://refactoring.guru/smells/smells)

  - [catalog of refactorings](https://refactoring.com/catalog/)

- [continuous integration](https://www.martinfowler.com/articles/continuousIntegration.html)

The [process tree](https://github.com/lucproglangcourse/processtree-scala) example illustrates continuous integration and automated quality checks using hosted services such as:

- [GitHub Actions](https://docs.github.com/en/actions): continuous integration and automated test runs on every push and pull request
- [Codecov](https://codecov.io/gh/LoyolaChicagoCode/processtree-scala): test coverage
- [Codacy](https://www.codacy.com/app/laufer/processtree-scala): automated code review

The [click counter](https://github.com/LoyolaChicagoCode/clickcounter-android-java) example includes additional hosted continuous integration and delivery targets suitable for mobile app development.

## Software design principles and patterns

The software development community has identified various principles intended to guide the design and development process, for example:

- [DRY](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself) (don't repeat yourself)
- [SoC](https://en.wikipedia.org/wiki/Separation_of_concerns) (separation of concerns)
- [SOLID](<https://en.wikipedia.org/wiki/SOLID_(object-oriented_design)>)

The community has also developed a body of [design patterns](https://sourcemaking.com/design_patterns) that represent reusable solutions to recurring problems. Some key Gang-of-Four patterns we will rely on in this course include:

- **Iterator:** provides a uniform way to traverse elements of a collection or stream one at a time without exposing its underlying representation.
- **Strategy:** encapsulates a family of interchangeable algorithms behind a common interface so callers can swap behavior at runtime (often simplified to first-class functions in functional languages).
- **Command:** turns an action or request into a self-contained object that can be queued, logged, passed around, or undone.
- **Composite:** composes objects into tree structures so that individual leaves and whole subtrees can be treated uniformly—the basis of abstract syntax trees.
- **Decorator:** attaches additional responsibilities to an object dynamically by wrapping it in another object that shares the same interface.
- **Visitor:** separates an operation from the object structure it operates on, making it easy to add new operations over a fixed hierarchy (and contrasting directly with algebraic data types and pattern matching).
- **Abstract Factory:** provides an interface for creating families of related objects without hard-coding their concrete classes.
- **Observer:** defines a one-to-many dependency so that when a subject's state changes, all registered listeners are notified automatically—a foundation for event-driven and reactive programming.

We will revisit and compare these patterns with functional and Scala 3 idioms throughout the course.

:::{note}
Language-specific design patterns are called *idioms*.
:::

(programming-language-history-and-paradigms)=
## Programming language history and paradigms

The resources in this section cover fundamental models of computation, language paradigms, and language principles.

- [overview talk](http://klaeufer.github.io/luc-amc.html) by Läufer and Thiruvathukal
- [programming languages paradigms: diagram](https://www.info.ucl.ac.be/~pvr/paradigmsDIAGRAMeng108.jpg) by Van Roy
- [programming languages paradigms: book chapter](https://www.info.ucl.ac.be/~pvr/VanRoyChapter.pdf) by Van Roy
- [](80-principles.md), with commentary on the principles from MacLennan (1999)
- [Turing completeness](https://en.wikipedia.org/wiki/Turing_completeness)
- [Church-Turing thesis](https://en.wikipedia.org/wiki/Church%E2%80%93Turing_thesis)

A *programming paradigm* is a fundamental style or approach to programming that reflects a mental model of computation. It determines what abstractions are available, how state and control flow are managed, and what kinds of problems a language is best suited for. Peter Van Roy's paradigm diagram (linked above) organises over 30 paradigms by their core features.

The major paradigms covered in this course are:

- **Imperative** ([](20-imperative.md)): computation as a sequence of state-changing statements; the dominant paradigm in languages like C, Java, and Python.
- **Object-oriented** ([](30-objectoriented.md)): computation modelled through objects that encapsulate state and behaviour; extends the imperative paradigm with encapsulation, inheritance, and polymorphism.
- **Functional** ([](40-functional.md)): computation as the evaluation of mathematical functions; emphasises immutability, higher-order functions, and algebraic data types; exemplified by Haskell, Scala, and Clojure.
- **Logic** ([](70-logic.md)): computation as logical deduction; programs are sets of facts and rules and execution is query-driven; exemplified by Prolog.
- **Concurrent** ([](60-concurrency.md)): computation as multiple simultaneous activities; raises issues of synchronisation, shared state, and nondeterminism.

A foundational theoretical result bounds all of these paradigms: the *Church-Turing thesis* states that every effectively computable function can be computed by a Turing machine (or equivalently, by a lambda calculus expression, or by a recursive function). A language capable of expressing every Turing-computable function is called *Turing complete*. Understanding this equivalence helps explain why paradigms differ in expressiveness of style but not in fundamental computational power.

## Popularity indices and performance comparisons

There are a number of programming language popularity indices and performance comparisons.
Before drawing any conclusions from these indices, it is important to understand their *methodology*.

- [PYPL PopularitY of Programming Language index](https://pypl.github.io)
- [TIOBE programming community index](http://www.tiobe.com/tiobe-index)
- [GitHub language popularity](https://github.blog/2023-11-08-the-state-of-open-source-and-ai) (scroll about half-way down to the relevant section)
- [Stack Overflow developer survey](https://insights.stackoverflow.com/survey)
- [Programming languages shootout benchmark](https://benchmarksgame-team.pages.debian.net/benchmarksgame/)

:::{note}
When consulting any popularity or performance index, ask: *What is the data source?* (search queries, job postings, GitHub commits, or benchmark runs each capture different things.) *What counts as "a language"?* (Some indices conflate dialects or treat Jupyter notebooks as Python.) *Does the index weight by project size or contributor count?* Understanding methodology prevents over-interpreting rankings. The PYPL and TIOBE indices publish their methodology; always read it before drawing conclusions.
:::

## Practice

1. **Classify requirements.** Take a command-line utility you use regularly and list two *functional* requirements and three *nonfunctional* requirements (at least one static, such as testability or maintainability, and one dynamic, such as latency or memory footprint). Explain how each NFR constrains your design.
2. **Apply SOLID to a smell.** Identify a concrete code smell (such as a god class or duplicated conditional logic) from a past project and explain which SOLID principle it violates and what refactoring addresses it without changing observable behavior.
3. **Evaluate a language index.** Pick one programming language popularity index (such as PYPL or TIOBE), inspect its published methodology, and list two biases that could skew its ranking for a systems or data-engineering team.
4. **Compare paradigm fits.** Choose a small problem—such as validating configuration files or scheduling tasks—and sketch how an imperative, object-oriented, and functional approach would each organize state and control.

5. **Separate a requirement from its evidence.** Choose a dynamic NFR for a command-line application. Identify a language feature or static analysis that could help satisfy it. What does that mechanism establish, and what would you still need to test, measure, or prove?

## Where we go next

This chapter establishes the conceptual and practical context for the rest of the book. Software requirements—both functional and nonfunctional—motivate language and paradigm choices throughout the course: testability drives separation of concerns, performance motivates complexity analysis, and maintainability favors clean, modular designs. Lightweight development practices (automated testing, refactoring, continuous integration) and SOLID design principles recur in every paradigm chapter as the standards against which code quality is measured.

Because all Turing-complete languages share the same theoretical expressive power, the interesting engineering questions concern expressiveness of *style*, safety guarantees, and fit to the problem domain. Before we dive into our first paradigm in Scala, chapter [](15-ai.md) establishes a disciplined framework for studying programming languages alongside AI coding assistants—treating compilers, tests, and formal specifications as external oracles.

## Further reading

- **Rick Kazman and Len Bass, *Toward Deriving Software Architectures from Quality Attributes* (1994).** See Table 2 for the original matrix of benefits and costs discussed in this chapter.
- **Bruce J. MacLennan, *Principles of Programming Languages: Design, Evaluation, and Implementation* (3rd ed., 1999).** Explains the language design principles used in the appendix to evaluate features and trade-offs.
- **Robert W. Sebesta, *Concepts of Programming Languages* (12th ed., Pearson).** Accessible survey of language design, paradigms, and implementation.
- **Peter Van Roy and Seif Haridi, *Concepts, Techniques, and Models of Computer Programming* (MIT Press, 2004).** Systematic treatment of paradigms organized around the paradigm concept diagram linked in this chapter.
- **Martin Fowler, *Refactoring: Improving the Design of Existing Code* (2nd ed., Addison-Wesley, 2018).** The standard catalog of behavior-preserving refactorings and code smells.
- **Robert C. Martin, *Clean Code* (Prentice Hall, 2008).** Practical guidance on writing maintainable code aligned with the NFRs discussed here.
- **[ThoughtWorks Technology Radar](https://www.thoughtworks.com/radar).** Regularly updated survey of languages, frameworks, and tools for tracking current industry practice.

See [References](79-references.md) for full publication details.

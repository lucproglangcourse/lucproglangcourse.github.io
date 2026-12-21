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

```{index}
single: requirement
```

Requirements fall into two broad categories: **functional requirements (FRs)** and **nonfunctional requirements (NFRs)**.

```{index}
single: functional requirement
see: FR; functional requirement
```

A *functional requirement* specifies what the system must do—either as an input–output mapping `y = f(x)` for a batch computation, or as an observable sequence of responses for an interactive or event-based system. Functional requirements define correctness: given valid inputs, does the system produce the right outputs or behaviors?

```{index}
single: nonfunctional requirement
single: quality attribute
single: testability
single: reliability
single: maintainability
see: NFR; nonfunctional requirement
seealso: nonfunctional requirement; quality attribute
seealso: testability; separation of concerns
```

A *nonfunctional requirement* specifies a quality attribute of `f` itself or of how it executes:

- **Testability** is often the most foundational NFR because it enables us to verify automatically whether functional requirements are met. Designing for testability—for example, separating I/O from core domain logic—frequently yields a cleaner, more modular architecture as a side effect.
- **Performance and scalability** capture how latency, throughput, and memory usage behave under load and as input size $n$ grows (for instance, asymptotic time and space complexity, including whether live working storage remains bounded).
- **Reliability** describes how predictably the system behaves across edge cases, invalid inputs, and concurrent schedules without crashing or corrupting state.
- **Maintainability** reflects how easily engineers can understand, modify, and extend the codebase without introducing regressions.

In practice, requirements are not static documents; they raise recurring process questions—how requirements evolve across the development lifecycle, how much big upfront design (BUFD) to trade off against a minimum viable product (MVP), and how automated testing and refactoring keep a codebase aligned with both FRs and NFRs as it grows.

```{index}
single: quality attribute; architectural trade-offs
single: Kazman, Rick
single: Bass, Len
```

Kazman and Bass (1994) compare six architectural design operations against eight software quality factors. A `+` marks a proposed benefit, `−` marks a proposed cost, and `+/−` marks an effect that can go either way; a blank means no significant predictable effect is asserted. For example, abstraction can improve modifiability while costing performance, and replication can improve reliability while making modification harder. These are context-dependent trade-offs, not guarantees. The book's later scorecards ask related questions about testability and constant-space scalability, neither of which is a column in this matrix.

:::{figure} images/KazmanQualityFactors.png
:align: center
:alt: Matrix of six architectural design operations by eight quality factors. Abstraction helps modifiability but can hurt performance; replication helps reliability but can hurt modifiability.

Quality factors versus design operations, adapted from Table 2 in Kazman and Bass (1994).
:::

```{index}
single: nonfunctional requirement; static quality
single: nonfunctional requirement; dynamic quality
```

**Static and dynamic qualities.** Maintainability concerns the structure of the program; latency, throughput, and peak memory concern its behavior under a workload. Some qualities span both perspectives: reliability is about what happens in execution, but a compiler can rule out some execution failures before the program runs. Conversely, a load test measures a dynamic property for the workloads tested; it does not prove a bound for all inputs. Whether a property concerns execution is a different question from when or how we check it.

Language features help us meet NFRs without guaranteeing them outright. A type checker can reject incompatible arguments before execution and help us find callers affected by an interface change. A runtime bounds check prevents an invalid memory access by rejecting the operation; it does not make the index correct. A return type that represents either an error or a successful result can make expected failures explicit, but callers still need a recovery policy. Keeping I/O out of a pure transformation makes it easier to test; it does not make the transformation correct or cheap to run.

```{index}
single: constant-space scalability
```

The chapters from [](20-imperative.md) through [](75-otherparadigms.md) return to four design forces: **testability**, **reliability**, **maintainability**, and **constant-space scalability**. The last asks whether the amount of *live working storage* stays bounded as input grows, stating what is held fixed (for example, window capacity) and what is counted (for example, buffered input or retained output). Each chapter asks what its techniques guarantee, what they merely make easier, and what evidence we still need. [](50-representationinterpretation.md) takes up the distinction between type checks, memory safety, and runtime resource bounds.

## Overview of a lightweight development process

As requirements evolve, a lightweight development process helps us check behavior and improve code quality. It usually combines three practices: automated regression testing, refactoring, and continuous integration.

```{index}
single: regression testing
```

[Automated regression tests](https://martinfowler.com/bliki/SelfTestingCode.html) express expectations about how the software should behave. Writing these expectations as code can be as satisfying as writing the implementation, and it makes the tests easy to run frequently. When a test exposes a mismatch with the intended behavior, fix the system under test (SUT) rather than changing the test to make it pass. Run the suite again after every bug fix, feature addition, or refactoring.

```{index}
single: refactoring
single: code smell
seealso: refactoring; regression testing
```

[Refactoring](https://www.refactoring.com/) improves the quality of the code without changing its observable behavior. At the level of the system, NFRs such as maintainability guide what to improve. At the level of individual modules or functions, [code smells](https://refactoring.guru/smells/smells) point to possible problems. The [catalog of refactorings](https://refactoring.com/catalog/) describes transformations for addressing such problems, and the regression suite helps check that behavior has not changed.

```{index}
single: continuous integration
see: CI; continuous integration
```

[Continuous integration](https://www.martinfowler.com/articles/continuousIntegration.html) makes building and testing a regular part of integrating changes. In the [process tree](https://github.com/lucproglangcourse/processtree-scala) example, [GitHub Actions](https://docs.github.com/en/actions) runs tests on every push and pull request, while [Codecov](https://codecov.io/gh/LoyolaChicagoCode/processtree-scala) reports test coverage and [Codacy](https://www.codacy.com/app/laufer/processtree-scala) provides automated code review. The [click counter](https://github.com/LoyolaChicagoCode/clickcounter-android-java) example extends this workflow with hosted integration and delivery targets suited to mobile app development.

These practices help us check changes; design principles and patterns help us decide which changes to make.

## Software design principles and patterns

```{index}
single: DRY principle
single: separation of concerns
see: SoC; separation of concerns
```

[DRY](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself) (*don't repeat yourself*) calls for expressing each piece of knowledge in one authoritative place so that it does not have to be updated in several places. [SoC](https://en.wikipedia.org/wiki/Separation_of_concerns) (*separation of concerns*) calls for keeping responsibilities such as input, domain logic, and output separate so they can be understood and changed independently.

```{index}
single: SOLID principles
single: single responsibility principle
single: open–closed principle
single: Liskov substitution principle
single: interface segregation principle
single: dependency inversion
see: DIP; dependency inversion
seealso: dependency inversion; SOLID principles
```

[SOLID](https://en.wikipedia.org/wiki/SOLID_(object-oriented_design)) collects five object-oriented design principles. *Single responsibility* gives a module one reason to change. *Open–closed* favors extending behavior without modifying existing code. *Liskov substitution* requires that a subtype honor the contract its clients expect of the supertype. *Interface segregation* keeps clients from depending on operations they do not use. *Dependency inversion* makes high-level policy and low-level details depend on abstractions rather than tying policy to a concrete implementation.

Consider a command-line tool that reads records and produces a summary. Keeping the validation rules in one place follows DRY; separating the summary calculation from input and output follows SoC. If that calculation consumes records through an abstract input interface rather than opening a file itself, it also follows dependency inversion: the same calculation can use file input in production and in-memory records in a test.

```{index}
single: design pattern
single: design pattern; Iterator
single: design pattern; Strategy
single: design pattern; Command
single: design pattern; Composite
single: design pattern; Decorator
single: design pattern; Visitor
single: design pattern; Abstract Factory
single: design pattern; Observer
seealso: design pattern; idiom
```

The community has also developed a body of [design patterns](https://sourcemaking.com/design_patterns) that represent reusable solutions to recurring problems. Some key Gang-of-Four patterns we will rely on in this course include:

- **Iterator:** provides a uniform way to traverse elements of a collection or stream one at a time without exposing its underlying representation.
- **Strategy:** encapsulates a family of interchangeable algorithms behind a common interface so callers can swap behavior at runtime (often simplified to first-class functions in functional languages).
- **Command:** turns an action or request into a self-contained object that can be queued, logged, passed around, or undone.
- **Composite:** composes objects into tree structures so that individual leaves and whole subtrees can be treated uniformly—the basis of abstract syntax trees.
- **Decorator:** attaches additional responsibilities to an object dynamically by wrapping it in another object that shares the same interface.
- **Visitor:** separates an operation from the object structure it operates on, making it easy to add new operations over a fixed hierarchy (and contrasting directly with algebraic data types and pattern matching).
- **Abstract Factory:** provides an interface for creating families of related objects without hard-coding their concrete classes.
- **Observer:** defines a one-to-many dependency so that when a subject's state changes, all registered listeners are notified automatically—a foundation for event-driven and reactive programming.

In the summary tool, an Iterator lets the calculation read one record at a time without knowing how the records are stored. A Strategy lets the caller choose a summary algorithm without changing how records are read. The two patterns address different kinds of variation: where the data comes from and what the program does with it. We will revisit and compare these patterns with functional and Scala 3 idioms throughout the course.

:::{note}
```{index}
single: idiom
```

Language-specific design patterns are called *idioms*.
:::

(programming-language-history-and-paradigms)=
## Programming language history and paradigms

```{index}
single: programming paradigm
```

Design patterns describe ways to solve recurring problems within a program. A *programming paradigm* shapes how we organise the program in the first place: it is a fundamental style or approach to programming that reflects a mental model of computation. It determines what abstractions are available, how state and control flow are managed, and what kinds of problems a language is best suited for.

The major paradigms covered in this course are:

- [**Imperative**](20-imperative.md): computation as a sequence of state-changing statements; the dominant paradigm in languages like C, Java, and Python.
- [**Object-oriented**](30-objectoriented.md): computation modelled through objects that encapsulate state and behaviour; extends the imperative paradigm with encapsulation, inheritance, and polymorphism.
- [**Functional**](40-functional.md): computation as the evaluation of mathematical functions; emphasises immutability, higher-order functions, and algebraic data types; exemplified by Haskell, Scala, and Clojure.
- [**Logic**](70-logic.md): computation as logical deduction; programs are sets of facts and rules and execution is query-driven; exemplified by Prolog.
- [**Concurrent**](60-concurrency.md): computation as multiple simultaneous activities; raises issues of synchronisation, shared state, and nondeterminism.

```{index}
single: Church–Turing thesis
single: computational equivalence
single: Turing completeness
single: expressiveness; computational
```

The [*Church-Turing thesis*](https://en.wikipedia.org/wiki/Church%E2%80%93Turing_thesis) states that every effectively computable function can be computed by a Turing machine (or equivalently, by a lambda calculus expression, or by a recursive function). A language capable of expressing every Turing-computable function is called [*Turing complete*](https://en.wikipedia.org/wiki/Turing_completeness). This equivalence helps explain why Turing-complete languages can differ in expressiveness of style without differing in fundamental computational power.

For more background on models of computation, see the [overview talk](http://klaeufer.github.io/luc-amc.html) by Läufer and Thiruvathukal. Peter Van Roy's [paradigm diagram](https://www.info.ucl.ac.be/~pvr/paradigmsDIAGRAMeng108.jpg) organises over 30 paradigms by their core features; his [book chapter](https://www.info.ucl.ac.be/~pvr/VanRoyChapter.pdf) develops the comparison in more detail. For a complementary perspective on language design, see [](80-principles.md), with commentary on the principles from MacLennan (1999).

## Popularity indices and performance comparisons

```{index}
single: language popularity index
```

Once we know what a language lets us express, we may also want to know how widely it is used or how well particular implementations perform. Those questions call for different kinds of evidence. The [PYPL PopularitY of Programming Language index](https://pypl.github.io) and the [TIOBE programming community index](http://www.tiobe.com/tiobe-index) offer rankings; compare their methods before treating those rankings as answers to the same question. For other perspectives, consider the [GitHub language popularity analysis](https://github.blog/2023-11-08-the-state-of-open-source-and-ai) (about halfway down the article) and the [Stack Overflow developer survey](https://insights.stackoverflow.com/survey): activity on a hosting platform and responses to a survey describe different populations.

```{index}
single: benchmarking
```

The [Programming languages shootout benchmark](https://benchmarksgame-team.pages.debian.net/benchmarksgame/) addresses performance rather than popularity. Its results describe particular implementations on particular tasks. Before applying a result to your own program, ask whether the task and measurement conditions resemble your workload.

:::{note}
When consulting any popularity or performance index, ask: *What is the data source?* (search queries, job postings, GitHub commits, or benchmark runs each capture different things.) *What counts as "a language"?* (Some indices conflate dialects or treat Jupyter notebooks as Python.) *Does the index weight by project size or contributor count?* Understanding methodology prevents over-interpreting rankings. The PYPL and TIOBE indices publish their methodology; always read it before drawing conclusions.
:::

:::{tip} NFR Scorecard
For the command-line summary tool, distinguish what a design choice helps with from the evidence needed to assess it.

- **Testability.** Separating the calculation from I/O lets tests supply records directly. Test the calculation against expected results and check the input and output paths separately.
- **Reliability.** An explicit error result lets the caller distinguish an invalid record from a successful calculation. Check that malformed or empty input produces the specified response; returning an error does not determine how to handle it.
- **Maintainability.** One validation policy and a separate output formatter localise changes. Trace a change to the output format and check whether it leaves validation and calculation untouched.
- **Constant-space scalability.** Reading one record at a time can avoid storing the entire input. With record size and summary state bounded, account for live input buffers and any retained output as the number of records grows. Measurements can check sampled workloads; a bound requires reasoning about what remains live.
:::

## Practice

The exercises apply the same distinction between a claim and its evidence to requirements, design choices, and language rankings.

1. **Classify requirements.** Take a command-line utility you use regularly and list two *functional* requirements and three *nonfunctional* requirements (at least one static, such as testability or maintainability, and one dynamic, such as latency or memory footprint). Explain how each NFR constrains your design.
2. **Apply SOLID to a smell.** Identify a concrete code smell (such as a god class or duplicated conditional logic) from a past project and explain which SOLID principle it violates and what refactoring addresses it without changing observable behavior.
3. **Evaluate a language index.** Pick one programming language popularity index (such as PYPL or TIOBE), inspect its published methodology, and list two biases that could skew its ranking for a systems or data-engineering team.
4. **Compare paradigm fits.** Choose a small problem—such as validating configuration files or scheduling tasks—and sketch how an imperative, object-oriented, and functional approach would each organize state and control.

5. **Separate a requirement from its evidence.** Choose a dynamic NFR for a command-line application. Identify a language feature or static analysis that could help satisfy it. What does that mechanism establish, and what would you still need to test, measure, or prove?

## Where we go next

This chapter establishes the conceptual and practical context for the rest of the book. Software requirements—both functional and nonfunctional—motivate language and paradigm choices throughout the course: testability drives separation of concerns, performance motivates complexity analysis, and maintainability favors clean, modular designs. Lightweight development practices (automated testing, refactoring, continuous integration) and SOLID design principles recur in every paradigm chapter as the standards against which code quality is measured.

Because all Turing-complete languages share the same theoretical expressive power, the interesting engineering questions concern expressiveness of *style*, safety guarantees, and fit to the problem domain. Before we dive into our first paradigm in Scala, [](15-ai.md) establishes a disciplined framework for studying programming languages alongside AI coding assistants—treating compilers, tests, and formal specifications as external oracles.

## Further reading

- **Rick Kazman and Len Bass, *Toward Deriving Software Architectures from Quality Attributes* (1994).** See Table 2 for the original matrix of benefits and costs discussed in this chapter.
- **Bruce J. MacLennan, *Principles of Programming Languages: Design, Evaluation, and Implementation* (3rd ed., 1999).** Explains the language design principles used in the appendix to evaluate features and trade-offs.
- **Robert W. Sebesta, *Concepts of Programming Languages* (12th ed., Pearson).** Accessible survey of language design, paradigms, and implementation.
- **Peter Van Roy and Seif Haridi, *Concepts, Techniques, and Models of Computer Programming* (MIT Press, 2004).** Systematic treatment of paradigms organized around the paradigm concept diagram linked in this chapter.
- **Martin Fowler, *Refactoring: Improving the Design of Existing Code* (2nd ed., Addison-Wesley, 2018).** The standard catalog of behavior-preserving refactorings and code smells.
- **Robert C. Martin, *Clean Code* (Prentice Hall, 2008).** Practical guidance on writing maintainable code aligned with the NFRs discussed here.
- **[ThoughtWorks Technology Radar](https://www.thoughtworks.com/radar).** Regularly updated survey of languages, frameworks, and tools for tracking current industry practice.

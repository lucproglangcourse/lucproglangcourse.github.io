(chapter-summary)=
# Summary

This chapter brings together the major themes of the course and reflects on the relationships among the paradigms studied.

## Revisiting the learning outcomes

At the start of the course ([](05-overview.md)) we identified five overarching learning outcomes. Here is where each was addressed:

```{list-table}
:header-rows: 1

* - Learning outcome
  - Primary chapter(s)
  - Key takeaway
* - Overview of programming paradigms
  - [](10-background.md), [](75-otherparadigms.md)
  - Paradigms are mental models of computation; each emphasizes different abstractions and tradeoffs.
* - Understanding of the PL design space
  - [](10-background.md), [](80-principles.md)
  - Language design is guided by principles such as orthogonality, abstraction, and security; these create a structured design space with known tradeoffs.
* - Proficiency in functional programming
  - [](40-functional.md)
  - Functional programming de-emphasizes mutable state in favor of immutable values, higher-order functions, algebraic data types, and composable effect types.
* - Understanding of program representation and interpretation
  - [](50-representationinterpretation.md)
  - Programs can be represented as abstract syntax trees; interpreters and compilers process these representations using structured operational semantics or type-directed translation.
* - Basic competence in concurrent programming
  - [](60-concurrency.md)
  - Concurrency introduces nondeterminism and shared-state hazards; strategies include mutual exclusion, lock-free immutable updates, single-owner confinement with bounded queues, futures, and structured concurrency.
```

## Paradigm comparison

```{index}
single: programming paradigm; comparison
```

Each paradigm studied in this course has a characteristic *primary abstraction* and *execution model*:

```{list-table}
:header-rows: 1

* - Paradigm
  - Primary abstraction
  - Mutability
  - Execution model
  - Representative languages
* - Imperative
  - Statement / variable
  - Central (state = memory)
  - Sequential steps
  - C, Java, Python, Scala
* - Object-oriented
  - Object / message
  - Encapsulated
  - Method dispatch
  - Java, C++, Python, Scala
* - Functional
  - Function / value
  - Discouraged (immutable preferred)
  - Expression evaluation
  - Haskell, Scala, Clojure, F#
* - Logic
  - Predicate / relation
  - Absent (pure logic)
  - Query / unification / backtracking
  - Prolog, Mercury
* - Concurrent
  - Thread / queue / future / actor
  - Shared (hazardous) or confined
  - Interleaved / parallel steps
  - Java, Scala, Go, Erlang, Rust
```

## Choosing a paradigm

```{index}
single: programming paradigm; selection
```

In practice, modern languages support multiple paradigms. The choice of which paradigm to emphasize depends on the problem structure:

- **Prefer functional style** when state is the primary source of bugs, when the computation is naturally expressed as data transformation, or when parallelism and concurrency are needed — immutability eliminates data-race hazards.
- **Prefer object-oriented style** when the domain has a rich type hierarchy, when encapsulation of mutable state is necessary, or when working within an OO framework or platform.
- **Prefer logic or constraint programming** when the problem is naturally expressed as constraint satisfaction, pattern matching over relational data, or rule-based reasoning (e.g., expert systems, type checkers, planners, schedulers).
- **Prefer concurrent, reactive, or event-driven abstractions** (bounded queues, futures, reactive streams, structured concurrency) when the problem involves multiple independent, long-running activities, I/O-bound tasks, or continuous event streams.
- **Combine paradigms** when no single paradigm is dominant — Scala 3, for example, blends OO and functional programming seamlessly, and standard-library futures, bounded queues, or structured-concurrency libraries (Cats Effect, ZIO, Ox) add principled concurrency on top.

## The sliding-window arc revisited

The sliding-window case study began with a space problem: a program that only needs the most recent words should not have to retain the entire input. The common rule is that, after each accepted word, the window contains the most recent words in arrival order, up to its capacity. The examples differ in where that rule is expressed, who owns the state, and what it costs to observe or verify an update.

```{index}
single: sliding window; paradigm comparison
single: nonfunctional requirement; trade-offs
```

A bounded window does not by itself guarantee bounded memory for the whole application: input buffers, pending events, or retained snapshots may grow independently. The comparison therefore turns on both the window rule and the behavior of the system around it.

```{list-table}
:header-rows: 1

* - Paradigm and chapter
  - Where the window rule lives
  - Nonfunctional trade-off
* - [Imperative](20-imperative.md)
  - A loop updates a mutable window as each word arrives, evicting the oldest word when needed.
  - Incremental updates avoid retaining the full input, but testing the update is harder when it is interleaved with input and output.
* - [Object-oriented](30-objectoriented.md)
  - A `SlidingWindow` object encapsulates its mutable state and uses observers to notify clients of changes.
  - Encapsulation protects the invariant and lets tests observe updates without using the console. Mutation is still present, and notification introduces a separate contract to test.
* - [Functional](40-functional.md)
  - A pure transition computes the next immutable window from the previous window and the incoming word.
  - Explicit inputs and outputs support property testing without I/O. The choice of immutable data structure affects the cost of updating the window, and retaining old versions can increase memory use.
* - [Concurrent](60-concurrency.md)
  - Multiple producers share a window through atomic updates or submit words through a bounded queue to a single owner.
  - Atomic updates can incur retries under contention. A bounded queue limits pending work but requires a policy for a full queue; either design needs an explicit account of which order defines “most recent.”
* - [Logic](70-logic.md)
  - The Prolog relation `next_window` describes which prior window, incoming word, and next window are consistent with the capacity.
  - The relation makes valid transitions explicit and can be queried with different arguments known. The supported query modes and search costs still depend on how the predicate is written.
* - [Other paradigms](75-otherparadigms.md)
  - SQL expresses the window over ordered rows; RxJS and EventEmitter express updates over streams or events; finite-domain constraints describe admissible values.
  - SQL leaves execution to the database but needs a defined row order. Stream and event versions make composition or notification explicit, but buffering and overload still need attention. Constraint solving supports queries about admissible values at a search cost.
```

## Cross-cutting themes

Several themes recur across the paradigms:

**Separation of concerns.**
Whether via modules and traits (OO), pure functions and effect types (functional), or aspects (AOP), the goal is to isolate distinct responsibilities so they can be developed, tested, and reasoned about independently.

**Representation and interpretation.**
Every paradigm requires that programs be represented as data (as ASTs, as Prolog term databases, as F-algebra fixpoints) before they can be interpreted, compiled, or transformed. The [program-representation chapter](50-representationinterpretation.md) shows this explicitly for an imperative toy language; the same idea underlies Prolog's meta-programming and Scala's macros.

```{index}
single: expressiveness; design trade-offs
```

**The cost of expressiveness.**
More expressive paradigms (logic, dependent types, higher-order functions) allow more to be *expressed* statically but may make *execution* less predictable or require more sophisticated tooling. Language design is a continuous negotiation between these forces.

**Verification, external oracles, and AI-assisted development.**
As discussed in the [AI chapter](15-ai.md), treat AI-generated code as a candidate to check, not as an authority on what the program should do. Write down the requirements before comparing implementations so that a plausible answer cannot silently change them. For the sliding window, such a change might preserve the capacity bound while retaining the oldest words instead of the newest, or discard repeated words even though the specification counts each occurrence.

```{index}
single: reference model
```

An external test oracle supplies expected behavior independently of the implementation under test. For sequential traces, a simple reference model can retain the full input seen so far and take its last *k* words after each arrival, where *k* is the capacity. That model is useful for checking finite traces even though it deliberately gives up the production implementation's space advantage. Agreement on those traces is evidence about behavior, not proof of correctness, bounded memory, or thread safety. Those claims require separate reasoning or checks; an AI-generated implementation and its AI-generated tests may share the same mistaken assumption.

## Capstone practice

1. **Compare two implementations against one specification.** Choose two sliding-window versions that can process the same sequential trace. State the capacity and ordering rules, then use an independent reference model to compare the windows after each arrival. Include an empty trace, capacity one, repeated words, and the first eviction. Justify which version you would use for an unbounded input stream under a fixed memory budget, accounting for storage outside the window itself.
2. **Make concurrent behavior testable.** Suppose two producers feed a single window and one can temporarily outpace the consumer. Define the order in which accepted words count as arriving and what happens when a bounded queue fills. Work through one interleaving, predict the observable result, and propose a test that controls the interleaving rather than relying on timing. Explain the trade-off between bounding memory and handling bursts.
3. **Audit an AI-assisted revision.** Ask an AI assistant to refactor one window implementation without changing its behavior. Before reviewing the proposal, record the contract and derive a small set of expected results independently. Identify one plausible requirement drift and a test that would expose it. Then explain which correctness or nonfunctional claims the tests support, which they leave open, and whether you would accept the revision.

## Further directions

Students wishing to deepen their knowledge of programming languages and paradigms may find the following resources useful:

- **Types and Programming Languages** by Benjamin Pierce (MIT Press, 2002): the standard graduate-level text on type theory, covering the lambda calculus, type safety, subtyping, and polymorphism.
- **Structure and Interpretation of Computer Programs (SICP)** by Abelson and Sussman ([online](https://mitpress.mit.edu/sites/default/files/sicp/index.html)): a classic treatment of functional programming, metacircular evaluation, and language implementation using Scheme.
- [Haskell](https://www.haskell.org/): the canonical pure functional programming language; studying it illuminates the design choices in Scala's functional features.
- [miniKanren](http://minikanren.org/) / [core.logic](https://github.com/clojure/core.logic): relational programming embedded in Scheme and Clojure; a modern, minimalist take on logic programming.
- **Contributing to course examples**: the course examples live in the [course GitHub organization](https://github.com/lucproglangcourse). Opening issues, submitting pull requests, and experimenting with new features is an excellent way to consolidate and apply what you have learned.

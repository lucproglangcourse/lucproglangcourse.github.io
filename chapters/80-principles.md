# Appendix: Programming Language Design Principles

```{index}
single: MacLennan, Bruce J.
single: programming language design principles
```

These principles come from the third edition of *Principles of Programming Languages* [@maclennan1999principles]. We paraphrase selected principles from [MacLennan's own summary](https://web.eecs.utk.edu/~bmaclenn/Classes/365/principles.html) and add examples from the languages studied in this book.

These principles are useful both for *evaluating* existing languages (does Java violate Orthogonality? does Python trade Regularity for Simplicity?) and for *understanding design tradeoffs* when implementing a language or library. Throughout the course, we encounter concrete illustrations of most of these principles; cross-references are provided where applicable.

- **{index}`Abstraction<single: ! abstraction>`**: Give a recurring pattern a name so it can be defined once and reused.
  *Example*: in Scala, a generic `fold` abstracts over the recurring pattern of iterating and accumulating; in Java, extracting a method instead of duplicating code. See [](40-functional.md).
- **{index}`Automation<single: ! automation>`**: Let tools handle repetitive work that people can easily get wrong.
- **{index}`Defense in Depth<single: ! defense in depth>`**: Use checks at several levels so that a missed error can still be caught elsewhere.
- **{index}`Information Hiding<single: ! information hiding>`**: Expose the contract callers need and conceal implementation details they should not depend on.
- **{index}`Labeling<single: ! labeling principle>`**: Use meaningful names instead of requiring users to remember positions in a long list.
- **{index}`Localized Cost<single: ! localized cost principle>`**: Avoid imposing the cost of a feature on programs that do not use it.
- **{index}`Manifest Interface<single: ! manifest interface principle>`**: Make a module's boundary and contract visible in the program text.
- **{index}`Orthogonality<single: ! orthogonality>`**: Give independent design choices separate controls.
  *Example*: Scala chooses member visibility separately from whether a field is reassignable: both `val` and `var` can be public or `private`.
- **{index}`Portability<single: ! portability>`**: Avoid unnecessary dependence on the target machine.
- **{index}`Preservation of Information<single: ! preservation of information>`**: Let programmers express facts that tools can use rather than forcing them to discard those facts.
- **{index}`Regularity<single: ! regularity>`**: Prefer a uniform rule to a growing collection of special cases.
- **{index}`Security<single: ! security principle>`**: Design the language so that violations of its rules or of expressed program constraints can be detected.
  *Example*: Scala's explicit-nulls and strict-equality modes can reject certain operations at compile time. They do not check unstated application requirements. See [](10-background.md) and [](50-representationinterpretation.md).
- **{index}`Simplicity<single: ! simplicity>`**: Keep both the basic concepts and their combination rules small and understandable.
- **{index}`Structure<single: ! structure principle>`**: Organize source code so its form helps readers predict the computation it performs.
- **{index}`Syntactic Consistency<single: ! syntactic consistency>`**: Use related forms for related concepts and distinct forms when the distinction matters.
- **{index}`Zero-One-Infinity<single: ! Zero-One-Infinity principle>`**: Avoid arbitrary finite limits on how often a construct can be used or combined.
  *Example*: Scala allows zero, one, or many traits to be mixed in (`class C extends A with B with D`); Java allows exactly one superclass — but zero, one, or many interfaces, respecting this principle for interfaces. A language that imposed a limit of "at most 3 traits" would be an arbitrary and therefore bad design choice.

:::{seealso}
- [](10-background.md) — the NFRs discussed there (testability, reliability, maintainability) correspond closely to principles such as Security, Abstraction, and Information Hiding.
- [](30-objectoriented.md) — Encapsulation illustrates Information Hiding; trait stacking illustrates Zero-One-Infinity.
- [](40-functional.md) — pure functions illustrate Security and Structure; the type system illustrates Preservation of Information.
:::

# INDEX_PLAN.md: Back-of-the-Book Index Plan

**Book:** *Programming Language Paradigms in Scala 3*  
**Subtitle:** Designing Reliable, Testable, and Scalable Systems  
**Edition:** Spring 2027  
**Status:** Proposed controlled vocabulary — pending editorial approval  
**Target formats:** MyST HTML and Typst PDF  
**Implementation status:** Partial; Chapter 20 includes the entries from its omission audit

## 1. Objectives

The index should help readers locate:

- Definitions of programming-language concepts.
- Explanations of programming paradigms and their distinguishing characteristics.
- Formal representations, semantic rules, and computational models.
- Algorithms and recurring implementation techniques.
- Significant Scala 3 constructs and abstractions.
- Software engineering principles and design patterns.
- Testing, verification, and reasoning techniques.
- Important authors, named results, and instructional tools.
- Comparisons of alternative implementations of the same problem.

The index is not intended to be:

- A concordance of every occurrence of a technical word.
- A duplicate of the table of contents.
- A replacement for the bibliography.
- A comprehensive list of APIs and library functions appearing in examples.
- An inventory of every programming language mentioned in the book.

**Editorial acceptance criterion:** A reader following an index entry should arrive at a passage that teaches, defines, demonstrates, or meaningfully compares the indexed concept.

---

## 2. Source Inventory and Reading Order

### 2.1 Configuration

The authoritative configuration is:

`/Users/laufer/Work/writing/lucproglangcourse/myst.yml`

Both the project table of contents and the Typst export use:

```yaml
toc:
  - file: chapters/index.md
  - pattern: 'chapters/*.md'
```

The project explicitly excludes:

```yaml
exclude:
  - chapters/detailedoutline.md
  - chapters/keyresources.md
```

The preface is supplied separately through `project.parts.preface`.

The index should follow the actual book order, not an unrestricted recursive search of Markdown files.

### 2.2 Ordered source inventory

All chapter filenames in this document are relative to the absolute directory:

`/Users/laufer/Work/writing/lucproglangcourse/chapters/`

The identifiers below are stable filename prefixes, **not printed chapter numbers**.

| ID | Source file | Title | Indexing policy |
|---|---|---|---|
| Front | `index.md` | Programming Language Paradigms in Scala 3 | Normally exclude introductory orientation |
| 05 | `05-overview.md` | Overview | Selective pedagogical concepts |
| 10 | `10-background.md` | Context and Background | High priority |
| 15 | `15-ai.md` | Studying Programming Languages with AI | High priority |
| 20 | `20-imperative.md` | The Imperative Programming Paradigm | High priority |
| 30 | `30-objectoriented.md` | The Object-Oriented Programming Paradigm | High priority |
| 40 | `40-functional.md` | The Functional Programming Paradigm | Very high priority |
| 50 | `50-representationinterpretation.md` | Program Representation and Interpretation | Very high priority |
| 60 | `60-concurrency.md` | The Concurrent Programming Paradigm | Very high priority |
| 70 | `70-logic.md` | The Logic Programming Paradigm | High priority |
| 75 | `75-otherparadigms.md` | Other Important Programming Paradigms | High priority |
| 78 | `78-summary.md` | Summary | Comparative synthesis only |
| 80 | `80-principles.md` | Appendix: Programming Language Design Principles | High priority for named principles |
| 83 | `83-resources.md` | Appendix: Resources | Exclude bibliographic listings |
| 85 | `85-software.md` | Appendix: Course Software | Selective instructional tools |
| 90 | `90-syllabus.md` | Appendix: Course Syllabus | Exclude administrative content |
| 94 | `94-references.md` | References | Exclude |
| 97 | `97-bookindex.md` | Index | Existing index renderer; preserve |

### 2.3 Excluded sources

Do not independently index:

- `_build/`
- `.myst/`
- Generated HTML, Typst, or PDF files.
- Template implementation files.
- Repository maintenance documentation.
- GitHub Actions workflows.
- Bibliography databases.
- Historical or semester-specific syllabi.
- `detailedoutline.md`
- `keyresources.md`
- Administrative front matter.
- Resource lists and further-reading bibliographies.

The excluded fragment files are included by other book pages. Indexing them independently risks creating duplicate or low-value locators.

---

## 3. Syntax & Placement Rules

### 3.1 Verified repository support

The repository uses standalone MyST Markdown rather than a Sphinx-based publishing pipeline.

| Component | Finding |
|---|---|
| Locally installed MyST | `v1.15.0` |
| HTML CI | `mystmd@1.15.0` |
| PDF CI | `mystmd@1.15.0` |
| HTML renderer | `book-theme` |
| PDF renderer | Custom Typst template |
| Existing index page | `97-bookindex.md` |
| Existing index generation | `{show-index}` directive |
| Existing chapter index annotations | None found |
| PDF index postprocessing | `patch-typst-index.mjs` |
| PDF build integration | `build-pdf.mjs` |

The installed MyST parser supports both:

- Inline `{index}` roles.
- Block `{index}` directives.

It also supports the entry types:

- `single`
- `pair`
- `triple`
- `see`
- `seealso`

The repository already contains the following index-generation directive in `97-bookindex.md`:

````markdown
# Index

```{show-index}
```
````

**Preserve this existing mechanism.** Do not introduce a separate indexing plugin, static alphabetical index, Sphinx extension, or independent Typst indexing package.

### 3.2 Preferred syntax: block directives

Use standalone `{index}` block directives as the default indexing mechanism.

#### Single primary entry

````markdown
```{index}
single: type inference
```

Type inference lets languages such as Haskell and Scala deduce many
function and variable types automatically.
````

#### Hierarchical entry

````markdown
```{index}
single: polymorphism; parametric
```

Parametric polymorphism allows an implementation to work uniformly
over different types.
````

#### Multiple related entries at one location

````markdown
```{index}
single: polymorphism
single: polymorphism; parametric
single: polymorphism; inclusion
single: polymorphism; ad hoc
single: polymorphism; coercion
single: Cardelli, Luca
single: Wegner, Peter
```
````

Use a shared block only when all entries genuinely refer to the same explanatory passage or comparison table.

#### Named author

````markdown
```{index}
single: MacLennan, Bruce J.
```
````

Explicit `single:` entries preserve commas in personal names without treating them as separators between independent terms.

#### Synonym cross-reference

````markdown
```{index}
see: AST; abstract syntax tree
```
````

#### Related-concept cross-reference

````markdown
```{index}
single: fold
seealso: fold; catamorphism
```
````

These are illustrative placement examples, not proposed changes to the chapter prose.

### 3.3 Secondary syntax: inline roles

The inline form is supported:

```markdown
A {index}`monoid` consists of an associative binary operation
and an identity element.
```

For visible text differing from the canonical entry:

```markdown
The {index}`abstract syntax tree <single: abstract syntax tree>`
represents the structure of a program.
```

However, inline roles should be exceptional rather than routine.

Prefer block directives because they:

- Preserve the original prose.
- Preserve existing emphasis and inline-code formatting.
- Avoid nesting indexing syntax within other Markdown constructs.
- Support several entries at one location.
- Simplify hierarchical and cross-reference entries.
- Keep editorial changes separate from instructional content.

**Default policy:** Use block directives throughout the initial indexing pass. Introduce inline roles only if a specific HTML or PDF positioning problem requires them.

### 3.4 Hierarchical syntax

Use:

```text
single: primary entry; subentry
```

For example:

```text
single: recursion; tail recursion
single: semantics; denotational
single: polymorphism; parametric
single: testing; property-based
```

Do not use `pair:` simply because an entry has two levels.

The installed MyST implementation interprets:

```text
pair: polymorphism; parametric
```

as reciprocal indexing, producing both:

```text
polymorphism
    parametric

parametric
    polymorphism
```

The second entry is usually undesirable.

Likewise, avoid `triple:` as a mechanism for expressing three levels of hierarchy. MyST generates reciprocal relationships rather than an ordinary three-level index tree.

**Maximum planned hierarchy: two levels.**

### 3.5 Placement rules

Place each directive:

1. At the first substantive definition or explanation of the concept.
2. Immediately before the explanatory paragraph, when practical.
3. After a section heading, never inside it.
4. Immediately before the introductory prose of a worked example.
5. Before the prose introducing a formal rule or mathematical definition.
6. Before the explanatory context of a comparison table.
7. At a later occurrence only when it teaches a genuinely different aspect.

Preferred:

````markdown
### Generalized fold (catamorphism)

```{index}
single: catamorphism
single: fold; generalized
single: F-algebra
```

The next question is what the implementation of the universal
fold method for `Fix` looks like.
````

For code-centered material, place the directive outside the example:

````markdown
```{index}
single: recursion; tail recursion
```

A tail-recursive implementation accumulates its result as follows:

```scala
// Existing Scala example remains unchanged.
```
````

For existing explicit MyST labels, preserve the relationship between the label and its target. Never insert an index directive between a label and the heading or object it labels.

### 3.6 Strict exclusions

**Never insert index annotations inside:**

- Fenced code examples.
- Existing fenced directives, including `list-table`, `include`, and `image`.
- Inline code spans.
- Display mathematics.
- Inline mathematics.
- Mathematical derivation blocks.
- Headings.
- Link destinations or URLs.
- Existing link labels.
- Citation syntax.
- Bibliography entries.
- YAML front matter.
- MyST labels and reference targets.
- Image captions or alternative text.
- Table cells.
- Generated content.
- Raw HTML.

Also exclude:

- Passing mentions.
- Routine variable names.
- Temporary identifiers.
- Exercise numbering.
- Administrative instructions.
- Installation commands without independent instructional significance.
- Lists of further reading.
- Repeated terminology in learning outcomes.
- Repeated terminology in chapter summaries unless the summary provides a substantive comparison.

### 3.7 Locator frequency

Use the following editorial limits rather than indexing every occurrence.

| Kind of entry | Recommended locators |
|---|---:|
| Local definition | 1 |
| Definition plus worked application | 1–2 |
| Concept developed across paradigms | 2–4 |
| Major recurring case study | Several, distinguished by subentry |
| Named author or theorem | Usually 1 |
| Synonym | Cross-reference only |
| Tool | 1 substantive instructional location, occasionally 2 |

Do not impose a fixed quota per chapter. Concept density differs significantly between chapters.

### 3.8 HTML and PDF behavior

The existing PDF build calls the index postprocessor:

`/Users/laufer/Work/writing/lucproglangcourse/patch-typst-index.mjs`

The postprocessor:

- Locates the generated `bookindex.typ` file.
- Recognizes generated index-target links.
- Resolves targets to printed page numbers.
- Suppresses repeated page numbers within a locator group.
- Retains clickable page references.
- Adds alphabetical heading labels.

Consequently:

- Do not hard-code page numbers.
- Do not generate manual index links.
- Do not generate separate HTML-specific and PDF-specific annotations.
- Do not edit generated Typst files.
- Preserve the existing `{show-index}` page.

Parser support and build integration have been inspected. End-to-end rendering of populated index entries, particularly cross-references and hierarchical entries, remains an implementation-stage verification requirement.

---

## 4. Controlled Vocabulary Conventions

### 4.1 Capitalization

Use lowercase for general concepts:

```text
abstract syntax tree
dependency injection
functional programming
memory safety
type inference
```

Preserve conventional capitalization for named concepts:

```text
Church–Turing thesis
F-algebra
Prolog
Scala
Sieve of Eratosthenes
SOLID principles
```

Preserve case-sensitive language and API identifiers:

```text
AtomicReference
Either
Fix
flatMap
foldLeft
LazyList
Option
scanLeft
Try
```

### 4.2 Singular and plural

Use singular nouns by default.

| Preferred | Avoid |
|---|---|
| actor | actors |
| algebraic data type | algebraic data types |
| compiler | compilers |
| design pattern | design patterns |
| invariant | invariants |
| monad | monads |
| type system | type systems |

Retain established plurals and conventional forms:

- semantics
- denotational semantics
- operational semantics
- programming language design principles
- SOLID principles
- futures and promises, where used as an established paired expression

### 4.3 Personal names

Use surname-first form:

```text
Bass, Len
Cardelli, Luca
Kazman, Rick
MacLennan, Bruce J.
Wegner, Peter
```

Index people when the text teaches an attributable contribution, not merely because their work appears in a resource list.

### 4.4 Acronyms

Prefer expanded terms as canonical entries when readers benefit from the expansion.

Examples:

```text
abstract syntax tree
algebraic data type
domain-specific language
structured operational semantics
```

Create cross-references:

```text
AST → abstract syntax tree
ADT → algebraic data type
DSL → domain-specific language
SOS → structured operational semantics
```

Retain well-established proper names and acronyms such as SQL, JVM, SOLID, and MUnit.

### 4.5 Related concepts

Distinguish genuine synonyms from related concepts.

| Terms | Treatment |
|---|---|
| AST / abstract syntax tree | Synonym |
| lexer / scanner | Synonym |
| fold / catamorphism | Related; generalized interpretation |
| recursion / corecursion | Related but different |
| dependency injection / dependency inversion | Related but different |
| concurrency / parallelism | Related but different |
| type safety / memory safety | Related but different |
| immutability / purity | Related but different |
| backtracking / nondeterminism | Related but different |
| reliability / correctness | Related but different |

---

## 5. Master Controlled Vocabulary

### Reading the tables

The target IDs resolve to the exact chapter filenames listed in Section 2.2.

For example:

- `40` means `40-functional.md`.
- `40, 50` means `40-functional.md` and `50-representationinterpretation.md`.

A semicolon represents an actual proposed MyST hierarchy.

Multiple targets indicate distinct instructional treatments, not every textual occurrence.

Cross-reference-only entries are collected separately in Section 6.

### A

| Canonical entry | Target chapters |
|---|---|
| abstraction | 30, 80 |
| abstraction; procedural | 20 |
| abstract class | 30 |
| abstract syntax tree | 50 |
| actor | 60 |
| actor model | 60 |
| advice | 75 |
| AI-assisted programming | 15 |
| AI-assisted programming; attribution | 15 |
| AI-assisted programming; characteristic failure modes | 15 |
| AI-assisted programming; collaborative mode | 15 |
| AI-assisted programming; consultative mode | 15 |
| AI-assisted programming; independent verification | 15 |
| AI-assisted programming; intensive mode | 15 |
| AI-assisted programming; learning cycle | 15 |
| AI-assisted programming; privacy and ownership | 15 |
| AI-assisted programming; reproducibility | 15 |
| AI-assisted programming; specification | 15 |
| AI agent | 15 |
| algebraic data type | 30, 40 |
| algebraic data type; behavioral decomposition | 40 |
| algebraic data type; interpreter representation | 50 |
| algebraic data type; recursive | 40 |
| algebraic data type; structural decomposition | 40 |
| algorithm; space complexity | 20, 40 |
| aliasing | 50 |
| anamorphism | 40 |
| aspect | 75 |
| aspect-oriented programming | 75 |
| AspectJ | 75 |
| assignment | 20 |
| assignment; operational semantics | 50 |
| asynchronous computation | 60 |
| atomic operation | 60 |
| AtomicReference | 60 |
| automation | 80 |
| automation bias | 15 |
| axiomatic semantics | 50 |

### B

| Canonical entry | Target chapters |
|---|---|
| backpressure | 75 |
| backtracking | 70, 75 |
| Backus–Naur form | 50 |
| Bass, Len | 10 |
| benchmarking | 10, 15 |
| block | 20 |
| Bloom's taxonomy | 05 |
| bounded queue | 60 |

### C

| Canonical entry | Target chapters |
|---|---|
| call by name | 20 |
| call by reference | 20 |
| call by value | 20 |
| callback | 30, 75 |
| cancelation | 60 |
| Cardelli, Luca | 50 |
| case class | 40 |
| catamorphism | 40 |
| choice point | 70 |
| Church–Turing thesis | 10 |
| class | 30 |
| class; abstract | 30 |
| class; instance | 30 |
| closure | 40 |
| code coverage | 85 |
| code smell | 10 |
| collection; aggregation | 40 |
| collection; filtering | 40 |
| collection; grouping | 40 |
| collection; projection | 40 |
| collection; strict evaluation | 40 |
| command-line application; argument parsing | 85 |
| command-line application; argument validation | 85 |
| command-line application; separation of concerns | 20, 30, 40 |
| command-line application; testing | 20, 85 |
| compilation | 50 |
| compiler | 50 |
| compiler; front end | 50 |
| computation; expression-oriented | 40 |
| computation; logical deduction | 70 |
| computation; state transition | 20, 40 |
| computational equivalence | 10 |
| concurrency | 60 |
| concurrency; coarse-grained | 60 |
| concurrency; design trade-offs | 60 |
| concurrency; fine-grained | 60 |
| concurrency; structured | 60 |
| concurrency; versus parallelism | 60 |
| concurrent programming | 60 |
| confinement | 60 |
| constant-space scalability | 05, 10, 20, 40 |
| constant-space scalability; buffering | 60, 75 |
| constant-space scalability; search | 70 |
| constraint logic programming | 70, 75 |
| constraint programming | 75 |
| constraint programming; domain | 75 |
| constraint programming; finite domain | 75 |
| constraint programming; labeling | 75 |
| constraint programming; propagation | 75 |
| constructor | 30 |
| context-free grammar | 50 |
| continuous integration | 10 |
| control flow | 20 |
| control flow; branching | 20 |
| control flow; iteration | 20 |
| control flow; sequential execution | 20 |
| corecursion | 40 |
| cross-compilation | 50 |
| cross-cutting concern | 75 |
| cut operator | 70 |

### D

| Canonical entry | Target chapters |
|---|---|
| data parallelism | 60 |
| dataflow programming | 75 |
| dataflow programming; computation graph | 75 |
| deadlock | 60 |
| declarative programming | 70, 75 |
| declarative semantics | 70 |
| defense in depth | 80 |
| denotational semantics | 50 |
| dependency injection | 30, 40 |
| dependency injection; trait-based | 30 |
| dependency inversion | 10, 30 |
| design pattern | 10 |
| design pattern; Abstract Factory | 10 |
| design pattern; Command | 10 |
| design pattern; Composite | 10 |
| design pattern; Decorator | 10 |
| design pattern; Interpreter | 50 |
| design pattern; Iterator | 10, 20 |
| design pattern; Observer | 10 |
| design pattern; Strategy | 10 |
| design pattern; Visitor | 10 |
| diamond problem | 30 |
| differential testing | 15 |
| domain model | 30 |
| domain-specific language | 50 |
| domain-specific language; external | 50 |
| domain-specific language; internal | 50 |
| DRY principle | 10 |
| dynamic dispatch | 30, 50 |
| dynamic semantics | 50 |

### E

| Canonical entry | Target chapters |
|---|---|
| effect system | 60 |
| eight queens problem | 70 |
| Either | 40 |
| encapsulation | 30 |
| end of file | 20 |
| endofunctor | 40 |
| endofunctor; composition law | 40 |
| endofunctor; identity law | 40 |
| enum | 30, 40 |
| equality; multiversal | 30 |
| error handling; composition | 40 |
| error handling; explicit failure representation | 40 |
| evaluation; lazy | 40 |
| evaluation; L-value | 50 |
| evaluation; R-value | 50 |
| evaluation; strict | 40 |
| event-driven programming | 75 |
| event-driven programming; callback | 75 |
| evidence ladder | 15 |
| example; dining philosophers | 60 |
| explicit nulls | 30, 60 |
| expression; evaluation | 50 |
| expression-oriented programming | 40 |
| expressiveness; computational | 10 |
| expressiveness; design trade-offs | 78 |
| external oracle | 15 |

### F

| Canonical entry | Target chapters |
|---|---|
| F-algebra | 40 |
| F-algebra; carrier | 40 |
| F-algebra; initial | 40 |
| F-coalgebra | 40 |
| fairness | 60 |
| failure; domain | 50 |
| failure; environmental | 50 |
| failure; resource exhaustion | 50 |
| failure; successive | 40 |
| Fibonacci sequence | 40 |
| finite-domain constraint | 75 |
| first-class function | 40 |
| Fix | 40 |
| fixed point; recursive type | 40 |
| flatMap | 40 |
| fold | 40 |
| fold; accumulator | 40 |
| fold; generalized | 40 |
| fold; intermediate results | 40 |
| fold; left | 40 |
| fold; right | 40 |
| foldLeft | 40 |
| foldRight | 40 |
| for comprehension | 40, 60 |
| for comprehension; desugaring | 40 |
| for comprehension; failure propagation | 40 |
| for comprehension; stateful computation | 40 |
| foreach | 40 |
| function; first-class | 40 |
| function; higher-order | 40 |
| function; partial | 40 |
| function; pure | 40 |
| functional programming | 40 |
| functional programming; dependency injection | 40 |
| functional programming; immutable state transition | 40 |
| functional requirement | 10 |
| Future | 60 |
| Future; eager execution | 60 |
| Future; sequencing | 60 |

### G

| Canonical entry | Target chapters |
|---|---|
| garbage collection; reachability | 50 |
| generate-and-test | 70 |
| genericity | 30, 40 |
| GitHub Codespaces | 85 |
| grammar; context-free | 50 |
| grammar; parsing expression | 50 |
| granularity; concurrent activity | 60 |
| ground term | 70 |

### H

| Canonical entry | Target chapters |
|---|---|
| heap; memory exhaustion | 50 |
| heap profiling | 20 |
| higher-order function | 40 |
| Horn clause | 70 |
| host language | 50 |
| HTML; declarative representation | 75 |

### I

| Canonical entry | Target chapters |
|---|---|
| idiom | 10, 30 |
| immutability | 40 |
| immutability; concurrent sharing | 60 |
| immutability; snapshot independence | 30, 40 |
| imperative programming | 20 |
| imperative programming; interpreter | 50 |
| inference rule | 50 |
| information hiding | 80 |
| inheritance | 30 |
| inheritance; multiple | 30 |
| inheritance; trait linearization | 30 |
| instance | 30 |
| integer division | 20 |
| interface | 30 |
| interface segregation principle | 10 |
| interleaving | 60 |
| interleaving; combinatorial growth | 60 |
| interleaving; sequential consistency | 60 |
| interpretation | 50 |
| interpreter | 50 |
| interpreter; expression evaluation | 50 |
| interpreter; mutable store | 50 |
| interpreter; record extension | 50 |
| interpreter; statement execution | 50 |
| invariant; concurrent safety | 60 |
| iterator | 20, 40 |
| iterator; exhaustion | 20 |
| iterator; incremental processing | 20, 40 |
| iterator; single-pass consumption | 40 |
| iterator; unbounded input | 20 |

### J

| Canonical entry | Target chapters |
|---|---|
| Java; comparison with Scala | 30 |
| join point | 75 |
| JVM; concurrency primitives | 60 |
| JVM; heap and stack | 50 |
| JVM; memory profiling | 20 |

### K

| Canonical entry | Target chapters |
|---|---|
| Kazman, Rick | 10 |

### L

| Canonical entry | Target chapters |
|---|---|
| labeling principle | 80 |
| lambda expression | 30, 40 |
| language model; context | 15 |
| language model; prediction | 15 |
| language model; tool use | 15 |
| language popularity index | 10 |
| large language model | 15 |
| latency | 60 |
| lazy evaluation | 40 |
| LazyList | 40 |
| lexer | 50 |
| lexical analysis | 50 |
| linear space complexity | 20 |
| linearization; Scala traits | 30 |
| Liskov substitution principle | 10 |
| list; recursive processing | 40 |
| liveness | 60 |
| livelock | 60 |
| LL parser | 50 |
| localized cost principle | 80 |
| lock | 60 |
| lock-free update | 60 |
| logging | 20, 85 |
| logic programming | 70 |
| logic programming; fact | 70 |
| logic programming; goal order | 70 |
| logic programming; query | 70 |
| logic programming; rule | 70 |
| logic programming; search | 70 |
| logical deduction | 70 |
| loop | 20 |
| lost update | 60 |
| LR parser | 50 |
| L-value | 50 |

### M

| Canonical entry | Target chapters |
|---|---|
| MacLennan, Bruce J. | 80 |
| maintainability | 10 |
| maintainability; separation of concerns | 30, 40 |
| manifest interface principle | 80 |
| map (higher-order function) | 40 |
| Map (collection trait); mutable | 20 |
| Map (collection trait) | 40 |
| memory footprint | 20 |
| memory safety | 50 |
| memory safety; bounds checking | 50 |
| memory safety; lifetime | 50 |
| memory store | 50 |
| message passing | 30, 60 |
| metamorphic testing | 15 |
| method overriding | 30 |
| modularity | 30, 40 |
| monad | 40 |
| monad; bind | 40 |
| monad; computational context | 40 |
| monad; pure | 40 |
| monoid | 40 |
| monoid; associative law | 40 |
| monoid; identity element | 40 |
| monitor | 60 |
| multicore execution | 60 |
| MUnit | 20, 85 |
| mutable state | 20 |
| mutable state; encapsulation | 30 |
| mutable state; shared | 60 |
| mutation testing | 15 |
| mutual exclusion | 60 |

**Editorial note:** `map` and `Map` are distinct Scala concepts. Verify that MyST preserves their separate entries. If necessary, use `map operation` and `Map collection` to avoid ambiguous sorting or normalization.

### N

| Canonical entry | Target chapters |
|---|---|
| negation as failure | 70 |
| nondeterminism | 60, 70 |
| nondeterminism; concurrent scheduling | 60 |
| nondeterminism; logical search | 70 |
| nonfunctional requirement | 10 |
| nonfunctional requirement; dynamic quality | 10 |
| nonfunctional requirement; static quality | 10 |
| nonfunctional requirement; trade-offs | 60, 78 |
| null safety | 30 |

### O

| Canonical entry | Target chapters |
|---|---|
| object | 30 |
| object language | 50 |
| object-oriented programming | 30 |
| object-oriented programming; domain modeling | 30 |
| object-oriented programming; modularity | 30 |
| open–closed principle | 10 |
| operational semantics | 50 |
| operational semantics; assignment | 50 |
| operational semantics; big-step judgment | 50 |
| operational semantics; expression evaluation | 50 |
| operational semantics; memory store | 50 |
| operational semantics; records | 50 |
| operational semantics; statement execution | 50 |
| operator overloading | 30, 50 |
| Option | 40 |
| orthogonality | 80 |
| overloading | 50 |

### P

| Canonical entry | Target chapters |
|---|---|
| parallelism | 60 |
| parallelism; data parallelism | 60 |
| parallelism; versus concurrency | 60 |
| parameter passing | 20 |
| parameter passing; call by name | 20 |
| parameter passing; call by reference | 20 |
| parameter passing; call by value | 20 |
| paradigm drift | 15 |
| paradigm translation | 15 |
| parser | 50 |
| parser combinator | 50 |
| parsing | 50 |
| parsing expression grammar | 50 |
| partial function | 40 |
| partial function; composition | 40 |
| pattern matching | 40, 50 |
| performance; benchmarking | 10, 15 |
| performance; concurrency | 60 |
| pipe operator; shell | 85 |
| pipeline | 40, 50, 75 |
| pipeline; functional | 40, 50 |
| pipeline; reactive | 75 |
| pipeline; shell | 60, 85 |
| pointcut | 75 |
| polymorphism | 30, 50 |
| polymorphism; ad hoc | 50 |
| polymorphism; Cardelli–Wegner taxonomy | 50 |
| polymorphism; coercion | 50 |
| polymorphism; inclusion | 30, 50 |
| polymorphism; parametric | 40, 50 |
| port | 30 |
| portability | 80 |
| predicate; bidirectional use | 70 |
| preservation of information | 80 |
| procedural abstraction | 20 |
| product type | 40 |
| programming language design principles | 80 |
| programming language semantics | 50 |
| programming language toolchain | 50 |
| programming paradigm | 10 |
| programming paradigm; comparison | 78 |
| programming paradigm; selection | 78 |
| Prolog | 70 |
| Prolog; cut | 70 |
| Prolog; goal ordering | 70 |
| Prolog; relational execution | 70 |
| Prolog; search and backtracking | 70 |
| Promise | 60 |
| property-based testing | 15, 85 |
| pure function | 40 |
| purity; separation from I/O | 40 |

### Q

| Canonical entry | Target chapters |
|---|---|
| quality attribute | 10 |
| quality attribute; architectural trade-offs | 10 |
| query; logic programming | 70 |
| queue; bounded | 60 |
| queue; mutable sliding window | 20, 30 |

### R

| Canonical entry | Target chapters |
|---|---|
| race condition | 60 |
| reactive programming | 75 |
| reactive programming; backpressure | 75 |
| reactive programming; push-based stream | 75 |
| reactive programming; versus event-driven programming | 75 |
| record | 50 |
| record; field selection | 50 |
| record; mutable cell | 50 |
| record; operational semantics | 50 |
| recursion | 40 |
| recursion; accumulator | 40 |
| recursion; generalized fold | 40 |
| recursion; stack safety | 40, 50 |
| recursion; structural | 30, 40 |
| recursion; tail recursion | 40 |
| recursion scheme | 40 |
| recursion scheme; anamorphism | 40 |
| recursion scheme; catamorphism | 40 |
| recursive type | 40 |
| redirection; shell input/output | 85 |
| refactoring | 10 |
| refactoring; object-oriented decomposition | 30 |
| reference model | 78 |
| referential transparency | 40 |
| regression testing | 10 |
| regularity | 80 |
| reification | 40 |
| relational programming | 70 |
| reliability | 10 |
| REPL | 20 |
| reproducibility; AI interaction | 15 |
| requirement | 10 |
| requirement; functional | 10 |
| requirement; nonfunctional | 10 |
| requirement drift | 15 |
| requirements-based testing | 15 |
| resource exhaustion | 50 |
| R-value | 50 |
| RxJS | 75 |

### S

| Canonical entry | Target chapters |
|---|---|
| safety; concurrency | 60 |
| safety; memory | 50 |
| safety; type | 50 |
| sbt | 85 |
| Scala; command-line execution | 20, 85 |
| Scala; enum | 30, 40 |
| Scala; explicit nulls | 30 |
| Scala; inheritance and traits | 30 |
| Scala; multiversal equality | 30 |
| Scala; type hierarchy | 30 |
| Scala; val and var | 20 |
| ScalaCheck | 85 |
| scalability; constant-space processing | 05, 20, 40 |
| scalability; concurrent buffering | 60 |
| scanLeft | 40 |
| Scastie | 85 |
| schedule; concurrent execution | 60 |
| scope | 20 |
| scripting style | 20 |
| Scoverage | 85 |
| search; backtracking | 70 |
| search; constraint propagation | 75 |
| search; generate-and-test | 70 |
| search; pruning | 70, 75 |
| security principle | 80 |
| semantics | 50 |
| semantics; axiomatic | 50 |
| semantics; big-step | 50 |
| semantics; declarative | 70 |
| semantics; denotational | 50 |
| semantics; dynamic | 50 |
| semantics; operational | 50 |
| semantics; small-step | 50 |
| semantics; static | 50 |
| separation of concerns | 10, 30, 40 |
| separation of concerns; behavior and structure | 40 |
| separation of concerns; computation and I/O | 20, 30, 40 |
| separation of concerns; type-level | 40 |
| sequential consistency | 60 |
| shared memory | 60 |
| sharing; structural | 30, 40 |
| side effect | 20, 40 |
| Sieve of Eratosthenes | 40 |
| simplicity | 80 |
| single responsibility principle | 10 |
| single-threaded UI rule | 60 |
| sliding window | 20 |
| sliding window; capacity constraints | 75 |
| sliding window; concurrent producers | 60 |
| sliding window; declarative SQL | 75 |
| sliding window; functional implementation | 40 |
| sliding window; imperative implementation | 20 |
| sliding window; object-oriented implementation | 30 |
| sliding window; paradigm comparison | 78 |
| sliding window; reactive implementation | 75 |
| sliding window; relational implementation | 70 |
| sliding window; shared specification | 20 |
| sliding window; snapshot independence | 30, 40 |
| sliding window; space complexity | 20, 40 |
| sliding window; verification | 15 |
| snapshot; immutability | 30, 40 |
| software transactional memory | 60 |
| SOLID principles | 10 |
| SOLID principles; dependency inversion | 10, 30 |
| SOLID principles; interface segregation | 10 |
| SOLID principles; Liskov substitution | 10 |
| SOLID principles; open–closed | 10 |
| SOLID principles; single responsibility | 10 |
| space complexity | 20, 40 |
| space complexity; live state | 40 |
| space complexity; retained history | 40 |
| SQL | 75 |
| SQL; window function | 75 |
| stack overflow | 50 |
| stack safety | 40, 50 |
| standard input | 20 |
| starvation | 60 |
| state machine | 20 |
| state; immutable transition | 40 |
| state; mutable | 20 |
| state; operational semantics | 50 |
| state; shared | 60 |
| state-space explosion | 60 |
| static checking | 15, 50 |
| static semantics | 50 |
| stream; incremental processing | 20, 40 |
| stream; pull-based | 40, 75 |
| stream; push-based | 75 |
| structural recursion | 30, 40 |
| structure principle | 80 |
| structured concurrency | 60 |
| structured operational semantics | 50 |
| subtype polymorphism | 30, 50 |
| sum type | 40 |
| synchronization | 60 |
| syntax | 50 |
| syntax analysis | 50 |
| syntactic consistency | 80 |
| syntactic sugar | 40 |

### T

| Canonical entry | Target chapters |
|---|---|
| tail call | 15, 40 |
| tail recursion | 40 |
| tangling | 20 |
| TensorFlow; computation graph | 75 |
| test oracle | 15, 70 |
| testability | 10 |
| testability; command-line application | 20 |
| testability; dependency injection | 30 |
| testability; pure function | 40 |
| testing; differential | 15 |
| testing; end-to-end | 20, 85 |
| testing; example-based | 85 |
| testing; metamorphic | 15 |
| testing; mutation | 15 |
| testing; property-based | 15, 85 |
| testing; regression | 10 |
| testing; requirements-based | 15 |
| testing; unit | 20, 85 |
| Thin Cake idiom | 30 |
| thread | 60 |
| thread; confinement | 60 |
| thread; virtual | 60 |
| thread safety | 60 |
| throughput | 60 |
| token; language model | 15 |
| token; lexical analysis | 50 |
| trait | 30 |
| trait; composition | 30 |
| trait; dependency injection | 30 |
| trait; linearization | 30 |
| Try | 40 |
| tuple | 20, 40 |
| Turing completeness | 10 |
| type checking | 50 |
| type checking; dynamic | 50 |
| type checking; host versus object language | 50 |
| type checking; static | 50 |
| type constructor | 40 |
| type hierarchy; Scala | 30 |
| type inference | 20, 40 |
| type parameterization | 30, 40 |
| type safety | 50 |
| type system | 50 |
| type system; static versus dynamic | 50 |
| type system; strong versus weak | 50 |
| typeclass | 40 |

### U

| Canonical entry | Target chapters |
|---|---|
| unification | 70 |
| unbounded input | 20, 40 |

### V

| Canonical entry | Target chapters |
|---|---|
| val | 20 |
| var | 20 |
| variable; lifetime | 20 |
| variable; mutable storage | 20 |
| variable; operational semantics | 50 |
| variable; unification | 70 |
| Vector; immutable window representation | 40 |
| verification | 15 |
| verification; concurrent execution | 60 |
| verification; independent evidence | 15 |
| verification; limits of testing | 15, 60 |
| verification; semantic argument | 15 |
| virtual thread | 60 |
| VisualVM | 20, 85 |
| von Neumann architecture | 20 |

### W

| Canonical entry | Target chapters |
|---|---|
| Wegner, Peter | 50 |
| window function; SQL | 75 |
| word-frequency histogram | 20 |

### X

| Canonical entry | Target chapters |
|---|---|
| XML; declarative data representation | 75 |
| XPath | 75 |
| XSLT | 75 |

### Y

No primary entries currently proposed.

Do not manufacture entries merely to populate every alphabetical section.

### Z

| Canonical entry | Target chapters |
|---|---|
| Zero-One-Infinity principle | 80 |

---

## 6. Cross-Reference Register

Cross-references are part of the controlled vocabulary, not additional page locators.

### 6.1 Synonyms and abbreviations — *see*

Use `see:` for noncanonical terminology that readers may reasonably search for.

| Lookup term | Canonical destination |
|---|---|
| ADT | algebraic data type |
| AI coding assistant | AI-assisted programming |
| anamorphism | unfold |
| AOP | aspect-oriented programming |
| AST | abstract syntax tree |
| BNF | Backus–Naur form |
| branching | control flow |
| CI | continuous integration |
| CLP | constraint logic programming |
| constant-space complexity | constant-space scalability |
| DI | dependency injection |
| DIP | dependency inversion |
| DSL | domain-specific language |
| DRY | don't repeat yourself
| end-to-end testing | testing |
| EOF | end of file |
| catamorphism | fold |
| FP | functional programming |
| FR | functional requirement |
| generics | genericity |
| iteration | control flow |
| LLM | large language model |
| mutable variable | mutable state |
| NFR | nonfunctional requirement |
| OOP | object-oriented programming |
| PEG | parsing expression grammar |
| scanner | lexer |
| sequential execution | control flow |
| SoC | separation of concerns |
| SOS | structured operational semantics |
| STM | software transactional memory |
| subtype inclusion | subtype polymorphism |
| unit testing | testing |

Example implementation:

````markdown
```{index}
single: algebraic data type
see: ADT; algebraic data type
```
````

Do not create separate direct locators for pure aliases.

### 6.2 Related concepts — *see also*

Use `seealso:` when both concepts have independent instructional value.

| Primary entry | Related entry |
|---|---|
| abstraction | information hiding |
| abstract syntax tree | interpreter |
| actor model | message passing |
| AI-assisted programming | verification |
| algebraic data type | pattern matching |
| algebraic data type | structural recursion |
| anamorphism | corecursion |
| anamorphism | catamorphism |
| atomic operation | mutual exclusion |
| axiomatic semantics | operational semantics |
| backtracking | nondeterminism |
| backtracking | cut operator |
| catamorphism | F-algebra |
| catamorphism | fold |
| compiler | interpreter |
| concurrency | parallelism |
| concurrency | synchronization |
| constant-space scalability | space complexity |
| constraint programming | logic programming |
| corecursion | lazy evaluation |
| declarative programming | logic programming |
| dependency injection | dependency inversion |
| dependency inversion | SOLID principles |
| design pattern | idiom |
| dynamic semantics | operational semantics |
| encapsulation | information hiding |
| error handling | monad |
| event-driven programming | reactive programming |
| external oracle | testing |
| F-algebra | fixed point |
| F-coalgebra | anamorphism |
| flatMap | monad |
| fold | scanLeft |
| for comprehension | flatMap |
| functional programming | immutability |
| Future | Promise |
| genericity | polymorphism |
| higher-order function | first-class function |
| immutability | thread safety |
| inheritance | polymorphism |
| interpreter | structured operational semantics |
| iterator | lazy evaluation |
| lazy evaluation | LazyList |
| lexical analysis | syntax analysis |
| liveness | safety |
| memory safety | type safety |
| monad | for comprehension |
| monoid | fold |
| mutable state | side effect |
| nondeterminism | interleaving |
| nonfunctional requirement | quality attribute |
| object language | host language |
| operational semantics | memory store |
| parallelism | concurrency |
| parser | abstract syntax tree |
| pattern matching | algebraic data type |
| polymorphism | type parameterization |
| property-based testing | ScalaCheck |
| race condition | synchronization |
| reactive programming | backpressure |
| recursion | corecursion |
| recursion | recursion scheme |
| refactoring | regression testing |
| reliability | type safety |
| semantics | syntax |
| separation of concerns | dependency injection |
| sliding window | constant-space scalability |
| stack safety | tail recursion |
| structured operational semantics | inference rule |
| synchronization | mutual exclusion |
| tail recursion | space complexity |
| testability | separation of concerns |
| testing | verification |
| thread safety | immutability |
| trait | dependency injection |
| type checking | type inference |
| type safety | memory safety |
| unification | backtracking |
| verification | external oracle |

Example:

````markdown
```{index}
single: concurrency
seealso: concurrency; parallelism
seealso: concurrency; synchronization
```
````

### 6.3 Cross-reference integrity

Before implementation:

- Every `see:` destination must exist as a canonical primary entry.
- Every `seealso:` destination must exist as a primary entry or a supported primary grouping.
- Avoid circular `see:` chains.
- Reciprocal `seealso:` relationships are permitted when useful.
- Generate each cross-reference once, not at every chapter occurrence.
- Do not assume that cross-references automatically become clickable links in both output formats; verify the rendered behavior.

---

## 7. Special Editorial Decisions

### 7.1 The sliding-window case study

The sliding window is the book’s principal longitudinal example. It warrants its own substantial index entry rather than being indexed independently under numerous incidental implementation names.

The intended reader-facing structure is:

```text
sliding window
    capacity constraints
    concurrent producers
    declarative SQL
    functional implementation
    imperative implementation
    object-oriented implementation
    paradigm comparison
    reactive implementation
    relational implementation
    shared specification
    snapshot independence
    space complexity
    verification
```

Do not index arbitrary example-specific identifiers such as:

```text
capacity
incoming
nextWindow
oldState
previous
step
window
word
words
```

These identifiers are meaningful inside the example but generally unsuitable as standalone index entries.

### 7.2 Recursion and recursion schemes

The functional programming chapter warrants unusually detailed indexing because it progresses from ordinary recursion to type-level separation of structure and behavior.

The index should support readers who search from either direction:

```text
recursion
    accumulator
    generalized fold
    stack safety
    structural
    tail recursion

recursion scheme
    anamorphism
    catamorphism

F-algebra
    carrier
    initial

endofunctor
    composition law
    identity law
```

Retain independent entries for `Fix`, `catamorphism`, `anamorphism`, `F-algebra`, and `F-coalgebra`. These are substantial instructional concepts, not incidental implementation vocabulary.

### 7.3 Programming-language semantics

Organize the formal material under both the general concept and the terminology readers are most likely to search for.

```text
semantics
    axiomatic
    big-step
    declarative
    denotational
    dynamic
    operational
    small-step
    static

operational semantics
    assignment
    big-step judgment
    expression evaluation
    memory store
    records
    statement execution
```

Give particular prominence to:

- Structured operational semantics.
- Inference rules.
- Memory stores.
- L-values and R-values.
- Aliasing in the records interpreter.
- The correspondence between semantic rules and interpreter implementations.
- The distinction between host-language and object-language guarantees.

Denotational and axiomatic semantics receive concise conceptual locators. They should not be indexed as though the book develops their complete mathematical frameworks.

### 7.4 Polymorphism

Use the Cardelli–Wegner taxonomy presented in the book:

```text
polymorphism
    ad hoc
    Cardelli–Wegner taxonomy
    coercion
    inclusion
    parametric
```

Also retain appropriate reader-facing entries for:

- Genericity.
- Method overriding.
- Operator overloading.
- Subtype polymorphism.
- Type parameterization.

Avoid treating these as interchangeable concepts.

### 7.5 Concurrent programming

The concurrency index should expose reasoning principles as well as mechanisms.

Readers should be able to find:

```text
concurrency
    coarse-grained
    design trade-offs
    fine-grained
    structured
    versus parallelism

interleaving
    combinatorial growth
    sequential consistency

safety
    concurrency
    memory
    type
```

The treatment of state-space explosion and interleaving counts merits a locator independent of the worked concurrent sliding-window example.

### 7.6 Software quality attributes

The recurring NFR scorecards are structurally important, but indexing every repeated label would dilute their usefulness.

Use introductory definitions and selected substantive manifestations:

| Concept | Principal instructional locations |
|---|---|
| Testability | Background; imperative, object-oriented, and functional refactorings |
| Reliability | Background; type-system guarantees; concurrency safety |
| Maintainability | Background; modularity and separation of concerns |
| Constant-space scalability | Background; indefinite input; immutable streaming; bounded concurrent buffering |
| Trade-offs | Concurrent programming and final paradigm comparison |

Do not add four identical index blocks to every chapter's NFR scorecard.

### 7.7 AI-assisted programming

The AI chapter should be indexed as a substantive methodological chapter, rather than as general course guidance.

Prioritize:

- Prediction versus proof.
- Independent verification.
- External oracles.
- Evidence ladder.
- Specification and requirement drift.
- Paradigm drift.
- Testing techniques.
- Privacy and reproducibility.
- Human responsibility for generated work.

Avoid indexing generic words such as *assistant*, *answer*, *prompt*, *response*, or *student* unless they form part of a larger defined concept.

### 7.8 Language design principles

Appendix 80 is a dedicated conceptual reference and warrants individual entries for the principles it defines:

1. Abstraction.
2. Automation.
3. Defense in depth.
4. Information hiding.
5. Labeling.
6. Localized cost.
7. Manifest interface.
8. Orthogonality.
9. Portability.
10. Preservation of information.
11. Regularity.
12. Security.
13. Simplicity.
14. Structure.
15. Syntactic consistency.
16. Zero-One-Infinity.

Index MacLennan as the attributed source of this framework.

### 7.9 Personal names and named contributions

Include authors whose contributions are substantively incorporated into the exposition.

| Author | Reason | Target |
|---|---|---|
| Bass, Len | Architectural design operations and quality attributes | 10 |
| Cardelli, Luca | Polymorphism taxonomy | 50 |
| Kazman, Rick | Architectural design operations and quality attributes | 10 |
| MacLennan, Bruce J. | Programming language design principles | 80 |
| Wegner, Peter | Polymorphism taxonomy | 50 |

Named results such as the Church–Turing thesis and the Sieve of Eratosthenes should be indexed directly under their established names.

Do not automatically create author entries for every citation or recommended textbook.

### 7.10 Terms intentionally not promoted

The following examples illustrate the distinction between the requested vocabulary conventions and the actual scope of this book.

| Candidate | Decision |
|---|---|
| TLA+ | No substantive treatment identified |
| Dijkstra, Edsger | No substantive attributed contribution identified |
| Hoare logic | Mentioned in the characterization of axiomatic semantics; no independent formal development |
| loop invariant | Appears primarily as a reasoning or verification prompt |
| state invariant | No standalone formal development identified |
| lambda calculus | Contextual reference in computational equivalence |
| Turing machine | Contextual reference in the Church–Turing discussion |
| category theory | Do not index the entire discipline solely because particular categorical abstractions are taught |
| Haskell | Comparative references alone do not warrant a general language entry |
| Python | Comparative syntax examples alone do not warrant a general language entry |
| Scala 3.9.0 LTS | Version metadata, not a durable conceptual entry |
| Git | Routine software prerequisite |
| GitHub | Routine repository and participation instructions |

Reconsider these decisions if future editions substantially expand the corresponding material.

---

## 8. Deduplication and Locator Review

The master vocabulary includes both conceptual groupings and familiar direct lookup terms. Before insertion, perform a final deduplication pass.

### 8.1 Potentially redundant entries

| Candidate pair | Resolution |
|---|---|
| abstract class / class; abstract | Prefer one direct entry and retain the hierarchical entry only if it improves navigation |
| first-class function / function; first-class | Same location; avoid unnecessary duplication |
| higher-order function / function; higher-order | Same location; retain preferred reader lookup |
| tail recursion / recursion; tail recursion | Retain both where useful |
| subtype polymorphism / polymorphism; inclusion | Retain taxonomy plus reader-facing lookup |
| operational semantics / semantics; operational | Retain because both are significant lookup paths |
| property-based testing / testing; property-based | Prefer hierarchy plus alias when sufficient |
| call by value / parameter passing; call by value | Consider direct lookup plus hierarchy |
| race condition / concurrency | Distinct concepts; retain both |
| foldLeft / fold; left | Retain API-specific lookup when separately explained |
| map (higher-order function) / Map (collection trait) | Keep the qualifiers so MyST indexes the two concepts separately |
| SQL; window function / window function; SQL | Prefer one primary entry and a cross-reference |
| genericity / type parameterization | Consolidate if they resolve to the same explanatory passage |

The final decision should favor the shortest index that preserves useful reader access paths.

### 8.2 Duplicate page policy

The Typst postprocessor already deduplicates repeated printed page numbers within a locator run.

Nevertheless, avoid inserting redundant targets in the source. HTML readers would still encounter unnecessarily repeated links.

### 8.3 Definition versus mention

Use this decision sequence for each candidate:

1. Does the passage define the term?
2. Does it explain how the concept works?
3. Does it present a worked implementation?
4. Does it establish a meaningful relationship or contrast?
5. Would a reader benefit from jumping directly to this passage?

If the answer to all five is no, omit the target.

A target listed in the vocabulary is an editorial candidate, not authorization to annotate every matching string. Where the final passage-level review reveals only a table label or isolated reference, remove or consolidate the candidate.

---

## 9. Implementation Plan

Implementation is divided into reviewable passes.

### Phase 1 — Establish the editorial baseline

- Approve this controlled vocabulary.
- Resolve redundant direct and hierarchical entries.
- Confirm the cross-reference register.
- Confirm the preferred block-directive convention.
- Create the root `INDEX_PLAN.md` without modifying chapter content.

### Phase 2 — Validate representative syntax

Before widespread insertion, test a small representative set covering:

- One simple primary entry.
- One hierarchical entry.
- Multiple related entries.
- One surname-first author.
- One acronym cross-reference.
- One `seealso:` cross-reference.
- One case-sensitive API identifier.
- One location adjacent to mathematics.
- One location adjacent to a code example.
- One term occurring in multiple chapters.

Verify both HTML and PDF output.

### Phase 3 — Index conceptual foundations

Process:

- `05-overview.md`
- `10-background.md`
- `15-ai.md`

Establish conventions for programming paradigms, quality attributes, verification, AI-assisted study, and named contributions.

### Phase 4 — Index the primary programming paradigms

Process:

- `20-imperative.md`
- `30-objectoriented.md`
- `40-functional.md`

Maintain consistent terminology for:

- State.
- Computation.
- Effects.
- Dependency injection.
- Separation of concerns.
- Testability.
- The sliding window.

### Phase 5 — Index representation and interpretation

Process:

- `50-representationinterpretation.md`

Perform a dedicated review of:

- Formal grammars.
- Semantic judgments.
- Abstract syntax trees.
- Interpreter implementation.
- Records.
- Type systems.
- Polymorphism taxonomy.

### Phase 6 — Index concurrency and declarative paradigms

Process:

- `60-concurrency.md`
- `70-logic.md`
- `75-otherparadigms.md`

Pay particular attention to distinctions between:

- Concurrency and parallelism.
- Safety and liveness.
- Functional and relational computation.
- Logical search and constraint propagation.
- Pull-based and push-based streams.

### Phase 7 — Index synthesis and appendices

Process selectively:

- `78-summary.md`
- `80-principles.md`
- `85-software.md`

Do not add index annotations to the resources, syllabus, references, or index page merely to achieve complete file coverage.

### Phase 8 — Global editorial review

- Remove redundant targets.
- Normalize spelling and capitalization.
- Validate author names.
- Validate synonyms and cross-references.
- Check alphabetical grouping.
- Check the usefulness of page locators.
- Review the final index as a reader rather than as a source-code maintainer.

---

## 10. Verification and Acceptance Criteria

### 10.1 Source integrity

Confirm that:

- [ ] Only approved book chapters contain new index markers.
- [ ] Original instructional prose is unchanged.
- [ ] Original code examples are unchanged.
- [ ] Mathematical expressions are unchanged.
- [ ] Existing headings and labels are unchanged.
- [ ] Existing links and citations are unchanged.
- [ ] No index marker occurs inside a prohibited construct.
- [ ] Every marker uses a canonical vocabulary entry.
- [ ] Every cross-reference has an existing destination.
- [ ] No generated files are modified or tracked.

### 10.2 HTML verification

Run the repository's existing strict HTML build:

```bash
make html
```

Confirm:

- [ ] The strict build succeeds.
- [ ] No unknown index roles or directives are reported.
- [ ] The index is populated automatically.
- [ ] Alphabetical navigation works.
- [ ] Primary entries render correctly.
- [ ] Hierarchical entries appear under the intended primary entry.
- [ ] Locator links land at meaningful explanatory passages.
- [ ] Author-name commas are preserved.
- [ ] Cross-references are readable.
- [ ] No raw index syntax appears in rendered chapter text.

### 10.3 PDF/Typst verification

Run:

```bash
make pdf
```

Confirm:

- [ ] MyST's strict Typst export succeeds.
- [ ] The custom Typst index postprocessor executes.
- [ ] The generated PDF contains a populated index.
- [ ] Printed page numbers correspond to the correct explanatory passages.
- [ ] Repeated page numbers are suppressed appropriately.
- [ ] PDF index links are clickable.
- [ ] Alphabetical headings render correctly.
- [ ] Long entries wrap without clipping.
- [ ] Hierarchical indentation remains readable.
- [ ] Cross-references do not become spurious numerical page references.
- [ ] No layout convergence warnings or missing-target errors occur.

### 10.4 Representative reader tests

Use realistic lookup tasks rather than relying exclusively on successful builds.

| Reader question | Expected lookup |
|---|---|
| Where is the difference between `foldLeft` and `scanLeft` explained? | `foldLeft`, `scanLeft` |
| Where is the shared sliding-window specification? | `sliding window; shared specification` |
| How is a recursive data type separated from its behavior? | `algebraic data type; behavioral decomposition` |
| What is the generalized fold over `Fix`? | `catamorphism`, `Fix` |
| How do L-values differ from R-values? | `L-value`, `R-value` |
| Where is the Cardelli–Wegner taxonomy? | `polymorphism; Cardelli–Wegner taxonomy` |
| Why does type safety not establish memory or concurrency safety? | `type safety`, `memory safety`, `thread safety` |
| Why is enumerating thread schedules impractical? | `state-space explosion` |
| How does Prolog prune search? | `cut operator`, `search; pruning` |
| How do reactive and event-driven programming differ? | `reactive programming; versus event-driven programming` |
| How can AI-generated solutions be independently checked? | `external oracle`, `verification` |
| Where are MacLennan's design principles explained? | `MacLennan, Bruce J.`, `programming language design principles` |

### 10.5 Final acceptance

The index is complete when:

1. Every retained locator leads to a substantive instructional passage.
2. Major concepts are discoverable under natural reader terminology.
3. Synonyms resolve consistently.
4. Hierarchical entries remain concise and useful.
5. The HTML and PDF editions present the same conceptual vocabulary.
6. Both strict build pipelines succeed.
7. Indexing has introduced no changes to instructional semantics or executable examples.

---

## These three central design decisions have been **APPROVED**

1. **Use block directives as the standard.** The installed MyST parser supports them, and they minimize interference with Scala examples, mathematical notation, existing emphasis, and cross-references.

2. **Use `single: primary; subentry` rather than `pair:` for hierarchy.** This is particularly important because the installed parser generates reciprocal entries for `pair:`, which would introduce considerable index noise.

3. **Treat the sliding window as a first-class longitudinal index entry.** It is one of the book's most distinctive pedagogical features, and the index should make its evolution across paradigms immediately discoverable.

The proposed vocabulary is deliberately comprehensive at the review stage. I would perform the final consolidation of overlapping entries before inserting annotations, without broadening the index into a mechanical keyword inventory.

**End of proposed `INDEX_PLAN.md`.**

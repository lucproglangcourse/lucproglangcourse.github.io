# Structural Editorial Audit & Revision Plan (`STRUCTURAL_AUDIT.md`)

**Manuscript:** *Programming Language Paradigms in Scala 3: Designing Reliable, Testable, and Scalable Systems*  
**Scope:** Chapters `05-overview.md` through `78-summary.md` (`00-index.md` excluded as front-matter/index).  
**Audit Dimensions:** S1 (Structural Consistency), S2 (Narrative Flow), S3 (Pedagogical Completeness).

---

## O1. Executive Diagnosis

- **Strongest Chapters:** `50-representationinterpretation.md` and `75-otherparadigms.md` are the manuscript's structural benchmarks. `50-representationinterpretation.md` translates formal BNF grammars and big-step structured operational semantics (SOS) line-for-line into Scala 3 `enum` interpreters with clear L-value/R-value diagrams and NFR analysis. `75-otherparadigms.md` unifies six diverse paradigms around a single central-question table and adapts the running sliding-window case study across SQL, RxJS, EventEmitter, AOP, Dataflow, and CLP(FD).
- **Recurring Slide-to-Prose Residue:** Nearly every core paradigm chapter (`10-background.md`, `20-imperative.md`, `30-objectoriented.md`, `40-functional.md`, `60-concurrency.md`, `70-logic.md`) retains lecture-note artifacts—most notably telegraphic 1–2 bullet subsections under `## Core elements` (or `## Core Elements`) and bare bulleted link lists to external GitHub repositories or documentation.
- **Template & Bookend Inconsistency:** The manuscript's strongest chapters follow a seven-part anatomy (*Opening + NFR Design Forces → Core Elements + Language Comparison Table → Worked Case Study → NFR Scorecard → Practice → Where we go next → Further reading*). However, `05-overview.md`, `15-ai.md`, and `78-summary.md` omit several of these bookends, and `20-imperative.md` is heavily front-loaded with CLI/build/logging tooling (~70% of the chapter) that overshadows imperative semantics.
- **Cross-Chapter Numbering Drift & Broken/Inaccurate Cross-References:** Several chapters contain stale hardcoded numbering (`"Chapters 4–10"` in `10-background.md`, `"Chapters 4, 5, and 6"` in `20-imperative.md`, `"Section 7.4"` in `50-representationinterpretation.md`) and one inaccurate cross-reference (`70-logic.md` points to `50-representationinterpretation.md` for a discussion of unification that does not exist there).
- **Highest-Leverage Improvements:** (1) Relocate or condense the heavy Scala/sbt/JLine/log4s tooling material in `20-imperative.md` into a software setup appendix so the imperative paradigm and early Scala syntax remain in focus; (2) inline minimal Scala code for the Thin Cake / `TreeBuilder` example in `30-objectoriented.md` instead of relying on external GitHub links; (3) audit and eliminate forward references to unintroduced Scala features (`Either`, `flatMap`, `Try`, `unsafeNulls`, `given`/`using`, `F[_]`) in `10-background.md`, `20-imperative.md`, `40-functional.md`, and `60-concurrency.md`.

---

## O2. Chapter-by-Chapter Audit

### 1. `05-overview.md` — *Overview*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (`## Resources`, `## Course outline`, overall anatomy):** The chapter opens with a strong motivating hook (the sliding-window out-of-memory failure) and includes `## Key learning outcomes` and `## Bloom's taxonomy`. However, `## Resources` is a three-bullet link list and `## Course outline` is three sentences pointing to an external syllabus appendix. It lacks `## Practice` (or a self-check), `## Where we go next`, and `## Further reading`.
  - **Flow (`## Course outline` → `## Bloom's taxonomy`):** There is no bridging transition explaining how the chapter sequence (`10-background.md` → `15-ai.md` → `20-imperative.md` ... → `78-summary.md`) builds the macro arc, nor why AI-assisted programming (`15-ai.md`) appears before the first paradigm chapter.
  - **Pedagogy (`## Key learning outcomes`):** Forward-references `80-principles.md`, `83-resources.md`, `appendix-software`, and `appendix-syllabus`, which are outside the uploaded chapter sequence; ensure these targets exist in the final build.
  - **Revision Guidance:** Expand `## Course outline` into a brief narrative roadmap of the book's four-part arc (Foundations & AI → Core Paradigms → Under the Hood → Concurrency, Logic & Synthesis) and add a `## Where we go next` bridge into `10-background.md`.

---

### 2. `10-background.md` — *Context and Background*
- **Overall Readiness Rating:** `Needs Structural Rework`
- **Specific Findings:**
  - **Structure (`## Overview of a lightweight development process`, `## Software design principles and patterns`, `## Programming language history and paradigms`, `## Popularity indices and performance comparisons`):**
    - `## Overview of a lightweight development process` is pure slide-outline residue: nested telegraphic fragments (`"when expressed as code, these are"`, `"fun to produce (like other coding)"`, `"convenient to run frequently"`) followed by bare repo links (`processtree-scala`, `clickcounter-android-java`).
    - `## Software design principles and patterns` opens with three bare acronym links (`DRY`, `SoC`, `SOLID`) without definitions.
    - `## Programming language history and paradigms` opens with six bare links before defining *programming paradigm* and *Church-Turing thesis*.
    - `## Popularity indices and performance comparisons` is a bare list of five links plus a note box.
    - Lacks an `NFR Scorecard` (acceptable here since it introduces the NFRs, though `## Software requirements` already previews them).
  - **Flow (`## Software requirements`):** Refers to `"Chapters 4–10"` returning to the four design forces; this hardcoded numbering is misaligned with the `05`–`78` file scheme and unclear when `15-ai.md` sits between `10` and `20`. Transition from `## Popularity indices and performance comparisons` to `## Practice` is abrupt.
  - **Pedagogy (`## Software requirements`):** Mentions `"A return type such as Either can make expected failures explicit"` before `Either` is introduced (`40-functional.md`). Introduces `SOLID` and eight GoF patterns (`Iterator`, `Strategy`, `Command`, `Composite`, `Decorator`, `Visitor`, `Abstract Factory`, `Observer`) in rapid succession without a concrete example or comparison table.
  - **Revision Guidance:** Rewrite `## Overview of a lightweight development process` as cohesive prose; briefly define DRY, SoC, and SOLID inline; replace `"Chapters 4–10"` with explicit chapter cross-references (`[](20-imperative.md)` through `[](75-otherparadigms.md)`); gloss `Either` in plain terms as an error-or-value return type.

---

### 3. `15-ai.md` — *Studying Programming Languages with AI*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (Chapter Anatomy):** While the prose quality inside `15-ai.md` is consistently high and well-developed, the chapter breaks the textbook's standard template: it has `## Learning outcomes` (not present in Chs 20–75) and `## Course workflow and recurring checkpoints`, but **omits** `:::{note} NFR Design Forces`, `:::{tip} NFR Scorecard`, `## Practice`, `## Where we go next`, and `## Further reading`.
  - **Flow (`## Using AI across programming paradigms`):** Discusses Imperative, OO, Functional, Program Representation, Concurrency, and Logic before any of those chapters have been taught. While framed as a preview/reference guide, the chapter ends abruptly on `## Course workflow and recurring checkpoints` without bridging into `20-imperative.md`.
  - **Pedagogy (`## Using AI across programming paradigms`, `## A worked example: from plausible to justified`):** Uses Scala 3 `List[A]`, `foldLeft`, `@tailrec`, `Either`, and pattern matching (`xs match case Nil => ...`) before Scala syntax is introduced in `20-imperative.md` and `40-functional.md`. Additionally, `20-imperative.md` later cites `15-ai.md` for *requirement drift* in the sliding-window specification, but `15-ai.md` never introduces or previews the sliding-window example.
  - **Revision Guidance:** Add `## Practice` (e.g., auditing an AI-generated `deduplicate` or `sum` candidate), `## Where we go next` (bridging to `20-imperative.md`), and `## Further reading`. Add a brief note at the start of `## Using AI across programming paradigms` clarifying that the paradigm subsections serve as a recurring reference checklist to revisit alongside Chapters 20–70.

---

### 4. `20-imperative.md` — *The Imperative Programming Paradigm*
- **Overall Readiness Rating:** `Needs Structural Rework`
- **Specific Findings:**
  - **Structure (`## Core elements`, Tooling sections):**
    - `### Named Mutable State`, `### Control Flow`, `### Procedural Abstraction`, `### Other Elements` under `## Core elements` are brief slide-style bullet lists.
    - **Severe pacing imbalance:** Four long tooling/infrastructure sections—`## Options for running Scala code`, `## Techniques for testing Scala code`, `## The role of command-line applications`, and `## The role of logging`—consume roughly two-thirds of the chapter, burying the imperative paradigm and delaying the `## Making command-line applications testable again` case study until the very end.
  - **Flow (`## Solving problems using built-in types and behaviors` → `## Options for running Scala code` → `## Making command-line applications testable again`):** Jumping from average-length/histogram scripts into `sbt`, `scoverage`, `SIGPIPE`, `mainargs`, `JLine`, `log4s`, and `ProgressBar` breaks the conceptual arc. Also, `## Making command-line applications testable again` refers to carrying the sliding-window problem `"across Chapters 4, 5, and 6"` (hardcoded numbering that excludes `70-logic.md` and `75-otherparadigms.md`).
  - **Pedagogy (Forward References):**
    - `## Solving problems using built-in types and behaviors` mentions `"custom algebraic data types"` and `"Cartesian product"` before ADTs are defined (`40-functional.md`).
    - `## Options for running Scala code` uses `Seq(1, 2, 3).map(f)` and `ScalaCheck` property-based testing before `map` is taught.
    - `### The role of EOF (end of file)` uses `flatMap`, `import scala.language.unsafeNulls`, `-Yexplicit-nulls`, and `.nn` before null safety is introduced (`30-objectoriented.md`).
    - `### Allowing the user to edit their input` uses `Iterator.continually`, `Try`, `takeWhile`, `foreach`, and `case Success(line) =>` pattern matching—all functional/ADT constructs not covered until `40-functional.md`.
  - **Revision Guidance:** Move or condense `## Options for running Scala code`, `### Measuring code coverage`, `### Command-line argument parsing`, `### Allowing the user to edit their input`, and `## The role of logging` into `appendix-software` (or a dedicated tooling guide), keeping only minimal `scala` CLI/MUnit and `stdin` iteration needed for the imperative examples. Expand `## Core elements` bullets into prose, fix `"Chapters 4, 5, and 6"`, and defer `unsafeNulls`/`.nn`/`Try` explanations or replace the JLine snippet.

---

### 5. `30-objectoriented.md` — *The Object-Oriented Programming Paradigm*
- **Overall Readiness Rating:** `Needs Structural Rework`
- **Specific Findings:**
  - **Structure (`## Core elements`, `## Defining domain models in object-oriented languages`, `## From familiar object-oriented languages to Scala`, `## Modularity and dependency injection`):**
    - `## Core elements` (`### Encapsulation` through `### Other Elements`) consists entirely of 1–2 bullet slide fragments.
    - `## Defining domain models in object-oriented languages` uses nested bullet fragments for addressing, aggregation, structural recursion, variation, and genericity, followed by four bare repo links (`shapes-android-java`, `SimpleExpressions.java`, `VisitorExpressions.java`, `Tree.java`).
    - `## From familiar object-oriented languages to Scala` is a 10-bullet list of external doc links, a 7-bullet Java note, and 5 bare repo links—zero prose walkthroughs of Scala classes/traits.
    - `### Design goals` under `## Modularity and dependency injection` also uses bare bullet fragments.
  - **Flow (`## Making command-line applications testable` → `## Defining domain models` → `## Modularity and dependency injection`):** The transition from the `SlidingWindow` observer refactoring to `Tree[A]` domain modeling and then to `processtree-scala` Thin Cake DI feels disjointed because three different codebases (`SlidingWindow`, `Tree`/`Shapes`, and `ProcessTree`) are interleaved without a unifying bridge.
  - **Pedagogy (`## Defining domain models`, `## Modularity and dependency injection`):**
    - Introduces `enum Tree[A] deriving CanEqual:` and `ArraySeq` in REPL output without explaining `enum` ADTs (`40-functional.md`) or `CanEqual` (which is only a bare link in the following section).
    - `### Scala traits` and `### The Dependency Inversion Principle` refer extensively to `common.IO`, `PrintSpec`, `TreeBuilder`, `MutableTreeBuilder`, `FoldTreeBuilder`, `common.Main`, and `fold.Main` from an external repository (`processtree-scala`) without showing their Scala definitions inline. A reader cannot verify how Thin Cake wiring actually compiles without leaving the book.
  - **Revision Guidance:** Expand `## Core elements` and `## From familiar object-oriented languages to Scala` into prose with short inline Scala 3 examples (especially `trait`, `class`, `enum`, and `CanEqual`). Add a minimal inline Scala 3 code listing of `TreeBuilder`, `FoldTreeBuilder`, `common.Main`, and `fold.Main` so `ProcessTreeTypeHierarchy.png` and the Thin Cake DI discussion are self-contained.

---

### 6. `40-functional.md` — *The Functional Programming Paradigm*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (`## Core Elements`, `## Solving problems using built-in types and behaviors`, `### Challenges`, `### Key insights`):**
    - `## Core Elements` (`### Expression-Oriented Computation`, `### Immutability`, `### First-Class and Higher-Order Functions`, `### Recursion`, `### Lazy Evaluation`, `### Other Elements`) remains in telegraphic bullet form (unlike `### Pattern Matching`, which is well-developed prose).
    - `## Solving problems using built-in types and behaviors` mixes a rich `Option[A]` note box with bare bulleted API/exploration links for `Seq`/`List`, `Map`, and `Try`, and an unexpanded bullet list of methods (`map`, `take`/`drop`, etc.).
    - `### Challenges` (5 terse bullets) and `### Key insights` (unexpanded prompts like `"Tree relate to ?!?"`) read like raw lecture-slide discussion prompts.
  - **Flow (`## A closer look at predefined behaviors on lists` → `## Separation of concerns at the type level` → `## Other useful abstractions`):** The jump from standard library list performance/tail recursion into category-theoretic `Fix` / initial F-algebras (`## Separation of concerns at the type level`) and then Cats `Monoid`/`Monad` (`## Other useful abstractions`) is steep, even with the graduate-student note.
  - **Pedagogy (`## Separation of concerns at the type level`, `## Other useful abstractions`):**
    - In `### Generalized fold (catamorphism)`, `case class Fix(unFix: F[Fix]): def cata[B](f: F[B] => B): B = f(this.unFix.map(_.cata(f)))` is presented as general code for an arbitrary functor `F`, but omits the type parameter `F[_]` and `Functor[F]` evidence needed for `.map` to compile in Scala 3.
    - `## Other useful abstractions` uses Cats (`import cats.Monoid`, `import cats.Monad`, `[A: Monoid]`, `[F[_]: Monad]`) without ever explaining Scala 3's `given`/`using` or context-bound syntax, or higher-kinded types (`F[_]`).
    - `### Behaviors based on recursive thinking` uses `var sum = 1` inside `countGroup` before converting to `shapes.map(...).sum`, which is pedagogically effective, though a brief note on why `Shape` uses `enum` (linking back to `30-objectoriented.md`'s `Tree`) would tighten the cross-chapter link.
  - **Revision Guidance:** Expand `## Core Elements` and `### Challenges` into prose; clarify the simplified pseudocode vs. full Scala 3 type-parameterized `Fix[F[_]]` (with `Functor[F]`); add a brief sidebar introducing Scala 3 context bounds (`[A: Monoid]`) and `F[_]` before the Cats examples.

---

### 7. `50-representationinterpretation.md` — *Program Representation and Interpretation*
- **Overall Readiness Rating:** `Polished`
- **Specific Findings:**
  - **Structure (`### Cross-compilation`, `## Domain-specific languages`):** Nearly every section is cohesive, well-paced textbook prose with clean ASCII diagrams (toolchain pipeline, DSL axes) and a clear `NFR Design Forces` / `NFR Scorecard` pair. Only `### Cross-compilation` (an older OpenWrt MIPS shell transcript) and `## Domain-specific languages` (two ASCII diagrams + 6 external links) feel slightly thin compared to the rest of the chapter.
  - **Flow (`### Structured operational semantics (SOS)` under Records):** Contains a stale hardcoded section reference: `"Sequence and while rules remain identical to Section 7.4"`.
  - **Pedagogy (`### What type checking buys us`):** Introduces *progress* and *preservation* `"In a simple small-step model"` without briefly contrasting small-step semantics ($\rightarrow$) against the big-step SOS ($\Downarrow$) used throughout the rest of the chapter. Also, `RecordsInterpreter` uses `enum Value derives CanEqual` without a quick reminder of `CanEqual`.
  - **Revision Guidance:** Replace `"Section 7.4"` with an explicit cross-reference to the earlier SOS subsection; add 2–3 sentences contrasting small-step vs. big-step operational semantics before defining progress and preservation; optionally update or trim the 2015 OpenWrt cross-compilation log if a modern target is preferred.

---

### 8. `60-concurrency.md` — *The Concurrent Programming Paradigm*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (`## Core Elements`, `## Motivation`, `## Concurrency vs. Parallelism`, `## Specific concurrency mechanisms`):**
    - `## Core Elements` (`### Threads and Shared Memory` through `### Actors and Reactive Models`) uses 2-bullet slide fragments.
    - `## Motivation` is an unexpanded nested bullet outline (`"When it is a natural fit for the problem domain..."`, `"These are some key concurrency considerations:"`).
    - `## Concurrency vs. Parallelism` uses bulleted definitions/examples and a bulleted `### Discussion`.
  - **Flow (`## Thread safety`):** References `"the CDER chapter for more details"`—an unexplained external acronym (`CDER` is only cited in `## Further reading` at the end of the chapter).
  - **Pedagogy (`## Worked example: concurrent producers sharing the sliding window`, `## Specific concurrency mechanisms`):**
    - `AtomicWindow` and `runWindowConsumer` use `.nn` without reminding readers of `-Yexplicit-nulls` from `20-imperative.md`.
    - `combinedCount` uses `(using ExecutionContext)` without explaining Scala 3 contextual parameters (`using`/`given`).
    - `## Specific concurrency mechanisms` introduces `Future`/`Promise` well, but `### Higher-level models and modern Scala 3 ecosystem` is a brief bulleted list of Cats Effect, ZIO, Ox, and STM without a short comparative example or mental model.
  - **Revision Guidance:** Expand `## Core Elements`, `## Motivation`, and `### Discussion` into prose; spell out `"CDER"` on first mention; add a 2-sentence gloss on `(using ExecutionContext)` and `.nn`.

---

### 9. `70-logic.md` — *The Logic Programming Paradigm*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (`## Core Elements`, `## Performance, nondeterminism, and the cut operator`):**
    - `## Core Elements` (`### Facts` through `### Other Elements`) is a series of 1–2 bullet slide fragments.
    - `## Performance, nondeterminism, and the cut operator` formats Benefits and Problems as broken inline bullet lists (`\- Allows programmers...`).
  - **Flow (`## Core Elements`):** The note box claims `"See also the discussion of unification in [](50-representationinterpretation.md)"`, but `50-representationinterpretation.md` does **not** discuss unification.
  - **Pedagogy (`## 8-Queens Example in Prolog`, `### The sliding window as a relation`):**
    - `next_window` uses `integer/1`, `length/2`, `;` (disjunction), `=:=`, and PlDoc mode annotations (`+Capacity, ?Word, is semidet`) without briefly introducing those Prolog operators/conventions.
    - `8queens.pl` uses `=\=`, `is`, and `\+` (negation as failure) without explaining why Prolog distinguishes `is` (arithmetic evaluation) from `=` (unification) and `=\=` (arithmetic inequality).
    - A visual search-tree diagram showing backtracking for a tiny query (e.g., `grandparent` or 4-queens) would significantly clarify depth-first search and choice points.
  - **Revision Guidance:** Expand `## Core Elements` and `## Performance, nondeterminism, and the cut operator` into prose (fixing `\-` formatting); remove or correct the inaccurate unification cross-reference to `50-representationinterpretation.md`; add a brief syntax box explaining `=`, `is`, `=:=`/`=\=`, `;`, and `\+` before `8queens.pl` and `next_window`.

---

### 10. `75-otherparadigms.md` — *Other Important Programming Paradigms*
- **Overall Readiness Rating:** `Polished`
- **Specific Findings:**
  - **Structure:** Very strong overall structure. Opens with a unifying 11-paradigm central-question table, includes `NFR Design Forces` and `NFR Scorecard`, adapts the sliding-window problem to SQL, RxJS, EventEmitter, and CLP(FD), and closes with `## Practice`, `## Where we go next`, and `## Further reading`.
  - **Flow:** Smooth transitions between paradigms, including an explicit ASCII contrast diagram (`Event-driven` vs. `Reactive` vs. `Dataflow` vs. `Concurrent`) and a `Compare the results` synthesis paragraph at the end of `## Constraint Programming`.
  - **Pedagogy (`## Declarative Programming`, `## Constraint Programming`):**
    - `Example: HTML` is a single line (`<h1>Hello, world!</h1>`) and `Example: XML and XSLT` jumps straight into a 35-line XML/XSLT listing without walking through how XPath `students/student[grade > 90]` selects nodes.
    - `## Constraint Programming` uses `clpfd` operators (`in`, `#=`, `#=<`, `label/1`) without a brief legend explaining why `#=`/`#=<` differ from standard Prolog `=`/`=<`.
  - **Revision Guidance:** Add 2–3 sentences walking through the XSLT/XPath selection mechanism and a short gloss on `clpfd` `#`-prefixed constraint operators.

---

### 11. `78-summary.md` — *Summary*
- **Overall Readiness Rating:** `Needs Prose Expansion`
- **Specific Findings:**
  - **Structure (Chapter Anatomy):** Cleanly revisits the five learning outcomes from `05-overview.md` and provides a `## Paradigm comparison` table, `## Choosing a paradigm`, `## Cross-cutting themes`, and `## Further directions`. However, it is very short (~100 lines) and lacks any capstone exercises or reflection prompts.
  - **Flow & Pedagogy (Macro Arc Synthesis):**
    - Omits a side-by-side synthesis of the book's central running thread—the **sliding-window case study** across Imperative (`20`), OO (`30`), Functional (`40`), Concurrent (`60`), Logic (`70`), and Other Paradigms (`75`).
    - Omits the **AI-assisted programming / external oracle** thread from `15-ai.md`, even though `05-overview.md` highlights working critically with AI as one of the book's four core reasons to study programming languages.
    - References `80-principles.md` in the learning-outcomes table (confirming it is an external appendix).
  - **Revision Guidance:** Add a concise `## The sliding-window arc revisited` summary table comparing all six paradigm implementations (and their NFR trade-offs), and add a fourth cross-cutting theme on **Verification, external oracles, and AI-assisted development** to close the loop with `15-ai.md`.

---

## O3. Prioritized Revision Roadmap

Revise chapters in the following order to maximize structural payoff and resolve cross-chapter dependencies incrementally:

| Priority | Chapter | Rating | Core Editorial Action |
|---|---|---|---|
| **1** | `20-imperative.md` | Needs Structural Rework | Offload/condense heavy CLI, logging, and build-tooling sections into an appendix; expand `Core elements` prose; remove forward references (`flatMap`, `Try`, `unsafeNulls`, `takeWhile`); fix `"Chapters 4, 5, and 6"`. |
| **2** | `30-objectoriented.md` | Needs Structural Rework | Expand `Core elements` and `From familiar OO languages to Scala` from link lists into prose; inline minimal Scala 3 code for `TreeBuilder`/Thin Cake DI; explain `enum` and `CanEqual`. |
| **3** | `10-background.md` | Needs Structural Rework | Rewrite `Overview of a lightweight development process` from slide bullets into prose; define DRY/SoC/SOLID inline; fix `"Chapters 4–10"` and unintroduced `Either` reference. |
| **4** | `40-functional.md` | Needs Prose Expansion | Expand `Core Elements` and `Challenges` into prose; scaffold `given`/`using` context bounds and `F[_]` before Cats examples; fix `Fix[F[_]]` type-parameter presentation. |
| **5** | `15-ai.md` | Needs Prose Expansion | Add standard chapter bookends (`Practice`, `Where we go next`, `Further reading`, NFR framing) and connect to the running sliding-window case study. |
| **6** | `60-concurrency.md` | Needs Prose Expansion | Expand `Core Elements`, `Motivation`, and `Concurrency vs. Parallelism` into prose; gloss `(using ExecutionContext)` and `.nn`; spell out `CDER`. |
| **7** | `70-logic.md` | Needs Prose Expansion | Expand `Core Elements` and `cut` into prose; fix inaccurate unification link to `50-representationinterpretation.md`; gloss `is`, `=\=`, `=:=`, `;`, and `\+` before `8queens.pl`. |
| **8** | `78-summary.md` | Needs Prose Expansion | Add capstone synthesis of the sliding-window progression and the AI/external-oracle theme from `15-ai.md`. |
| **9** | `05-overview.md` | Needs Prose Expansion | Expand `Course outline` into a macro-arc narrative and add `Where we go next` into `10-background.md`. |
| **10** | `75-otherparadigms.md` | Polished | Add brief walkthrough of XSLT/XPath selection and gloss `clpfd` `#`-prefixed constraint operators. |
| **11** | `50-representationinterpretation.md` | Polished | Fix stale `"Section 7.4"` reference; add a 2-sentence bridge from big-step to small-step semantics before progress/preservation. |

## Topic Maps

Here are the two separate **40 × 50-minute hour (2,000-minute)** curriculum mapping tables in Markdown, updated with your requested columns and **COMP 371 Coverage** mapped to `proglang.pdf`.

### SE2014 Curriculum Mapping (`se2014.pdf`)

*Bloom levels (`k` = Knowledge, `c` = Comprehension, `a` = Application) and relevance (`E` = Essential, `D` = Desirable) follow the SE2014 SEEK specification [64, 65, 122–126, 185].*

| Reference (code) | Title | Bloom level (k,c,a) | Essential vs. Desirable (E/D) | Hours (est.) | COMP 371 Coverage |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `CMP.cf.1` | Programming fundamentals (control and data, typing, recursion) | a | E | 4.0 | Ch. 4, 6: Imperative control/state, recursion, recursion patterns |
| `CMP.cf.8` | Programming language basics | a | E | 2.0 | Ch. 4, 7, 9–10: Paradigm foundations and language design space |
| `CMP.ct.1` | API design and use | a | E | 1.0 | Ch. 2, 5: Traits, modularity, dependency injection |
| `CMP.ct.2` | Code reuse and libraries | a | E | 1.0 | Ch. 5–6, 8: Predefined types, collections, parallel/reactive libraries |
| `CMP.ct.3` | Object-oriented runtime issues (e.g., polymorphism and dynamic binding) | a | E | 2.0 | Ch. 5: Domain modeling, traits, subtype/dynamic dispatch |
| `CMP.ct.4` | Parameterization and generics | a | E | 3.0 | Ch. 2, 6: Parametricity, generic ADTs, higher-kinded types |
| `CMP.ct.5` | Assertions, design by contract, and defensive programming | a | E | 1.0 | Ch. 2–3: Specifications and external oracles for verification |
| `CMP.ct.6` | Error handling, exception handling, and fault tolerance | a | E | 1.0 | Ch. 6, 8: `Option`/total error handling, async failure & cancelation |
| `CMP.ct.7` | State-based and table-driven construction techniques | c | E | 1.0 | Ch. 4, 6: State transitions vs. immutable pattern matching |
| `CMP.ct.9` | Grammar-based input processing (parsing) | a | E | 4.0 | Ch. 7: Scanners (lexical analyzers), parsers (syntax analyzers), ASTs |
| `CMP.ct.10` | Concurrency primitives (e.g., semaphores and monitors) | a | E | 6.0 | Ch. 8: Explicit threads, actors, software-transactional memory (STM) |
| `CMP.ct.11` | Construction methods for distributed software (e.g., cloud and mobile computing) | a | E | 2.0 | Ch. 8: Asynchronous futures/promises, task-parallel library |
| `CMP.tl.1` | Development environments | a | E | 0.5 | Ch. 1–2, 4: Console apps, build/automation, logging |
| `CMP.tl.3` | Unit testing tools | c | E | 0.5 | Ch. 1–3: Automated testing frameworks and verification |
| `DES.con.4` | Design principles (information hiding, cohesion, and coupling) | a | E | 1.0 | Ch. 2, 5: Separation of concerns, SOLID principles |
| `DES.str.1` | Function-oriented design | c | E | 3.0 | Ch. 6: Algebraic data types, pure functions, higher-order functions |
| `DES.str.2` | Object-oriented design | a | E | 2.0 | Ch. 5: Domain modeling, traits, dependency injection |
| `DES.str.4` | Aspect-oriented design | — | D | 0.5 | Ch. 10: Comparative survey of aspect-oriented programming |
| `DES.dd.1` | Design patterns | a | E | 1.5 | Ch. 2: GoF/POSA patterns in Scala |
| `VAV.tst.1` | Unit testing and test-driven development | a | E | 1.0 | Ch. 1–3: Testing workflows and AI-assisted test verification |
| `PRO.evo.3` | Refactoring | c | E | 0.5 | Ch. 1–3: Refactoring across paradigms and AI-assisted refactoring |
| `REQ.rfd.5` | Analyzing quality (nonfunctional) requirements (e.g., safety, security, usability, and performance) | a | E | 1.0 | Ch. 1, 3–4: Constant-space complexity, reliability, security |
| `PRF.pr.2` | Codes of ethics and professional conduct | c | E | 0.5 | Ch. 3: Accountability, transparency, provenance, privacy in AI-assisted SE |
| **Total** | | | | **40.0** | **Chapters 1–10 (40 × 50-min hours / 2,000 min)** |

---

### CS2023 Curriculum Mapping (`3664191.pdf`)

*CS2023 defines skill levels (`Explain`, `Apply`, `Evaluate`, `Develop`) and categorizes topics as `CS Core`, `KA Core`, or `Non-core`; parenthetical `(k, c, a)` equivalents are included to match your requested schema [4, 51–53, 85, 111, 174].*

| Reference (code) | Title | Bloom level (k,c,a) | Core CS vs Core KA vs Non-core | Hours (est.) | COMP 371 Coverage |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `FPL-OOP` | Object-Oriented Programming | Develop (a) | CS Core / KA Core | 4.5 | Ch. 4–5: Imperative state, domain modeling, traits, dependency injection |
| `FPL-Functional` | Functional Programming | Develop / Explain (c, a) | CS Core / KA Core | 8.5 | Ch. 6: ADTs (enums, options, lists, maps, trees), pattern matching, recursion, HOFs |
| `FPL-Types` | Type Systems | Develop (a) | CS Core / KA Core | 4.0 | Ch. 2, 6: Parametricity, predefined types, algebraic types, higher-kinded types |
| `FPL-Translation` | Language Translation and Execution | Explain (c) | CS Core / KA Core | 4.5 | Ch. 7: Language design space, interpreters, compilers, DSLs |
| `FPL-Abstraction` | Program Abstraction and Representation | Explain (c) | KA Core | 3.0 | Ch. 7: Scanners (lexical analyzers), parsers (syntax analyzers), ASTs |
| `FPL-Parallel` | Parallel and Distributed Computing | Develop / Explain (c, a) | CS Core / KA Core | 6.5 | Ch. 8: Parallel collections, futures/promises, actors, STM, functional data structures |
| `PDC-Coordination` / `PDC-Evaluation` | Concurrency Coordination & Evaluation | Evaluate / Develop (c, a) | CS Core / KA Core | 2.0 | Ch. 8: Explicit threads, progress reporting, cancelation, task-parallel library |
| `FPL-Logic` | Logic Programming | Explain (c) | KA Core | 1.5 | Ch. 9: Relations, unification, backtracking |
| `FPL-Event-Driven` | Event-Driven and Reactive Programming | Develop (a) | CS Core / KA Core | 1.0 | Ch. 10: Reactive streams (ReactiveX), event-driven and dataflow paradigms |
| `FPL-Aspect` | Aspect-Oriented Programming | Explain (c) | Non-core | 0.5 | Ch. 10: Aspect-oriented programming (crosscutting concerns) |
| `SE-Design` / `SE-Requirements` / `SE-Validation` / `SE-Refactoring` | Software Design, Requirements, V&V, and Refactoring | Explain / Apply (c, a) | CS Core / KA Core | 3.0 | Ch. 1–2: Functional/nonfunctional requirements, SOLID, GoF/POSA, testing, refactoring |
| `SEP-Professional-Ethics` (incl. `FPL-SEP`) | Society, Ethics, and the Profession (AI-Assisted SE & Accountability) | Evaluate / Apply / Explain (c, a) | CS Core | 1.0 | Ch. 3: AI-assisted SE, verification oracles, transparency, provenance, privacy, accountability |
| **Total** | | | | **40.0** | **Chapters 1–10 (40 × 50-min hours / 2,000 min)** |

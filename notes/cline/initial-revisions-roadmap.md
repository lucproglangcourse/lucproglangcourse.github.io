This ebook has a strong pedagogical spine: it uses Scala 3.9.0 LTS to connect programming paradigms to engineering trade-offs and gives students a framework for AI-assisted programming. The core revision batches (PRs 1–6) are complete: book structure, the three-paradigm sliding-window spine, Scala 3.9.0 LTS tooling/resources, the Chapter 7 SOS-to-Scala bridge and ASCII diagrams, the Chapter 8 concurrency worked examples, and the Chapter 10/11 comparative synthesis. Optional follow-ups remain a repo-wide external-link audit, additional self-contained listings (such as ProcessTree), standardized COMP 471 Deep Dive callouts, end-of-chapter Bloom exercises, and domain-themed examples.

1. What Works

• The "Single-Problem Evolution" Spine: Starting with a straight-line imperative script, hitting the wall of testability and constant-space complexity, introducing OO traits/Dependency Inversion (Thin Cake) to decouple I/O, and finally moving to FP immutability and ADTs is the strongest part of the book. It gives students an engineering reason why paradigms exist rather than treating them as arbitrary syntax.
• Chapter 3 (Studying Programming Languages with AI): Preserve the distinctions between plausibility and validity and between accidental and essential difficulty, along with the treatment of external oracles, requirement drift, and paradigm drift.
• NFRs as Design Drivers: Tying language features (static types, immutability, concurrency primitives) directly to nonfunctional requirements (testability, reliability, scalability) elevates the book above a typical syntax manual.
• Connecting Formalism to Code: Showing Structured Operational Semantics (SOS) alongside an actual interpreter implementation—and bridging ADTs to initial F-algebras (Fix and cata) for graduate students—gives the text real academic depth.

2. What Sucks (Structural & Pedagogical Friction)

• DONE PDF hierarchy: The MyST/Typst export has an unnumbered Preface, followed by Overview as Chapter 1 and the remaining chapters at the top level.
• DONE Inconsistent chapter depth: Chapters 3 (AI), 4 (Imperative), 6 (Functional), 8 (Concurrent), and 10 (Other Paradigms) now have consistent textbook depth, worked examples, ASCII diagrams, and comparative synthesis (aligned with Chapter 11 Summary).
• DONE Language transition in Chapters 4–6: Keep short Python and Java bridges and explicit semantic contrasts, but teach the sliding-window refactoring and the imperative-to-functional comparisons in Scala 3. The later SOS treatment is separate.
• DONE Legacy tooling alignment (external-link audit pending): Replaced Travis CI, removed the Scala 3.2.0 REPL banner and obsolete scoverage caveat, aligned Chapters 4–6 and the software/resources appendices on Scala 3.9.0 LTS (unified `scala` CLI, `sbt` slash syntax, MUnit, current `mainargs`/`slf4j-simple`). The Typst PDF includes hyperlink annotations, including for the former “concise reference” example. Repo-wide external destination checks and Akka/RxScala concurrency updates remain separate tasks.

3. What Should Be Removed

• DONE Administrative front matter: The PDF uses a single Preface with contributor guidance and AI disclosure; it has no standalone build-status, index, or search chapters.
• DONE Inline TODO admonitions and TODO appendix: Removed from the course content; the work is tracked in GitHub issues #70–#74.
• DONE Redundant course outline: Overview summarizes the chapter sequence and links to the sole detailed weekly outline in the Course Syllabus appendix.
• DONE Legacy concurrency material: Removed Akka Streams, RxScala, and deprecated Android `AsyncTask` from the main teaching path in Chapter 8; replaced legacy gists with `concurrency-scala` and `playws-explorations-scala`, and added worked Scala 3.9.0 LTS examples (`synchronized`, `AtomicReference`, bounded `LinkedBlockingQueue`, `Future`/`Promise`) plus modern structured-concurrency outlook (Cats Effect/FS2, ZIO, Ox, virtual threads).
• DONE Whiteboard photos in Chapter 7 (Program Representation and Interpretation): Replaced the low-contrast whiteboard photos in “Type systems” and “Domain-specific languages” with accessible ASCII art diagrams and a four-dimension type-system summary table.

4. What Should Be Added

• Self-Contained Code Listings (partially done): The imperative, object-oriented, and functional sliding-window evolution (Chapters 4–6) and the simple imperative SOS interpreter (Chapter 7) are now self-contained. Remaining key examples (such as ProcessTree) still live behind GitHub links.
• DONE A Bridge from SOS Rules to Scala Code: Added a self-contained Scala 3.9.0 LTS `Expr`/`Stmt`/`Cell` interpreter (`eval` and `exec`) and concrete store trace directly below the SOS rules in Chapter 7.
• Grad-Student Callout Boxes: You already mark advanced sections (3.6.6, 3.6.7) for grad students. Standardize a "COMP 471 / Deep Dive" admonition across all chapters (e.g., subtyping variance in OO, monad transformers/typeclasses in FP, small-step vs. big-step SOS in Semantics, and memory models/happens-before in Concurrency).
• End-of-Chapter Exercises: Add 3–5 short conceptual and coding exercises per chapter (tagged by Bloom's taxonomy levels from Section 3.1.6).

5. Natural Fits for Hybrid, Embedded, Telecom, Ham Radio & City Data Examples

Your domain interests fit naturally into the course's core constraints (constant-space streaming, fault tolerance, parsing, and concurrency) without feeling forced:
1. Constant-Space Streaming & Imperative/FP Pipelines (3.4.7 & 3.6.2) — City of Chicago Open Data Portal:
	• Why it fits: Processing massive municipal datasets (e.g., CTA bus telemetry, 311 service requests, or crime/traffic logs via Iterator / LazyList) gives a concrete, real-world reason why lines.toList blows up the heap while Iterator keeps a flat VisualVM sawtooth profile.
	• FP payoff: Replacing the synthetic Person("Alice", "Chicago") table on p. 67 with a ServiceRequest(srType, ward, status) case class makes filter, groupBy(_.ward), and scanLeft immediately authentic.
2. ADTs, Pattern Matching & Parsing (3.6.3 & 3.7.2) — Amateur Radio APRS / NMEA Packets:
	• Why it fits: APRS (Automatic Packet Reporting System) or GPS NMEA-0183 sentences ($GPGGA,...) are compact, real-world wire protocols with strict syntax, checksums, and distinct packet variants (position reports, weather telemetry, messages).
	• PL payoff: Modeling an AprsPacket as a Scala 3 enum (sum of products) and writing a parser combinator or recursive-descent parser in Chapter 3.7 is far more motivating than arithmetic expressions (1 + 2 * 3).
3. Concurrent, Reactive & Dataflow Paradigms (3.8 & 3.10.2) — Cyberphysical / IoT Sensor & SDR Telemetry:
	• Why it fits: A smart-home heat-pump/solar controller or a software-defined radio (SDR) / ADS-B aircraft receiver naturally exhibits concurrent producers (hardware interrupts/serial ports), backpressure, cancellation, and time-varying reactive streams (Rx / fs2).
	• PL payoff: Demonstrating why an actor or confined-state loop prevents race conditions when updating a cyberphysical control state (e.g., HVAC relay setpoint vs. outdoor temperature sensor) makes Section 3.8.7 (Shared State) concrete.
4. Logic & Constraint Programming (3.9 & 3.10.6) — Repeater Frequency / Mesh Routing Allocation:
	• Why it fits: Assigning non-interfering simplex/duplex radio channels or LoRa/Meshtastic node hops subject to geographic distance and band-plan rules maps cleanly onto Prolog backtracking and clpfd finite-domain constraints (a practical cousin to 8-Queens).
5. Cross-Compilation & Toolchain (3.7.1) — Embedded Linux / Travel Router:
	• Why it fits: You already have a great OpenWrt MIPS cross-compilation example on p. 83—expanding it slightly to contrast native C cross-compilation with Scala Native or JVM bytecode portability connects directly to MacLennan's Portability principle in Appendix 3.12.
Would you like to tackle one of these next:
• Restructure the Sphinx toctree and chapter layout (turning 3.3–3.11 into top-level chapters and moving administrative stubs to a Preface)
• Draft a concrete Scala 3 + City Data / APRS telemetry example to replace one of the legacy Java sections
• Flesh out the Concurrent (3.8) and Other Paradigms (3.10) chapters to match the depth of the Functional Programming chapter

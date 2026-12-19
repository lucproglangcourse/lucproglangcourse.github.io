# December 18 revision plan — status audit

I reviewed the revision plan against the current `main` branch (`7efd0fe8`), the merged commit history, the manuscript sources, and the existing generated PDF.

**Bottom line: The planned editorial work is substantially complete. One substantive enhancement remains deliberately deferred, and one syllabus consistency check remains worth confirming.**

## 1. Scope of review

Only one file currently matches `notes/cline/*20261218.md`:

- `/Users/laufer/Work/writing/lucproglangcourse/notes/cline/updated-revisions-plan-20261218.md`

The earlier `concrete-revisions-plan-20261218.md` was in the unpushed commit on the subsequently deleted `docs/consolidate-course-outline` branch. It is not present on `main`.

The updated plan was written against commit `49564f4`, before the subsequent editorial batches.

## 2. Structural and pedagogical improvements

| Planned item | Status | Resolution |
|---|---|---|
| NFR Design Forces opening boxes, Chapters 4–10 | ✅ Complete | [#101](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/101) |
| NFR Scorecard closing boxes, Chapters 4–10 | ✅ Complete | [#101](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/101) |
| Expand Chapter 7 §§7.1–7.3 into explanatory prose | ✅ Complete | [#99](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/99) |
| Replace legacy SOS slide screenshots | ✅ Complete | [#99](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/99), [#100](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/100) |
| Scala 3 records syntax and complete interpreter | ✅ Complete | [#99](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/99), [#105](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/105) |
| Extend sliding-window example into Chapter 9 | ✅ Complete | [#102](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/102) |
| Extend sliding-window example into Chapter 10 | ✅ Complete | [#102](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/102) |
| Standardize COMP 471 graduate deep dives | 🟡 Deferred | **Batch D2** |

### Outstanding: Batch D2 — Graduate deep dives

This is the only substantial pedagogical enhancement from the plan that remains outstanding.

Chapter 6 already identifies its graduate-oriented sections on F-algebras and monoids/monads. Equivalent standardized extensions have not been introduced throughout the other paradigm chapters.

| Chapter | Potential graduate extension | Status |
|---|---|---|
| 4. Imperative | Reasoning about mutable state, invariants, and resource bounds | Pending |
| 5. Object-oriented | Subtyping, variance, and substitutability | Pending |
| 6. Functional | F-algebras, monoids, and monads | Existing; standardize presentation |
| 7. Representation and interpretation | Small-step vs. big-step semantics; progress and preservation | Partially covered |
| 8. Concurrency | Memory models and happens-before relationships | Pending |
| 9. Logic | SLD resolution and search strategies | Pending |
| 10. Other paradigms | Comparative semantics of reactive, dataflow, and constraint models | Pending |

The Chapter 4 and Chapter 10 topics above are suggested extensions; the original plan did not prescribe specific topics for them.

**Recommendation:** Keep D2 deferred until after the Spring 2027 edition freeze. This is new instructional content rather than a correction.

## 3. Visual, formatting, and mathematical issues

| Planned item | Status |
|---|---|
| Chapter 8 binomial coefficient rendering | ✅ Complete |
| Chapter 8 interleaving table formatting | ✅ Complete |
| Chapter 8 factorial formula line break | ✅ Complete |
| Four legacy Chapter 7 slide screenshots | ✅ Complete |
| §6.1.8 Java/Scala column collision | ✅ Complete |
| Literal double backticks around `common.Main` | ✅ Complete |
| Literal double backticks in partial-functions admonition | ✅ Complete |
| Escaped email addresses and visible `mailto:` prefixes | ✅ Complete |
| Preface spilling onto a nearly empty third page | ✅ Complete |
| Chapter 4 split Note box | ✅ Resolved in current pagination |
| Chapter 4 split sliding-window table | ✅ Resolved in current pagination |
| Chapter 7 blank space caused by slide placement | ✅ Complete |
| Personal filesystem paths in Scoverage screenshots | ✅ Complete |

These were addressed primarily through [#96](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/96), [#99](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/99), [#105](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/105), and [#109](https://github.com/lucproglangcourse/lucproglangcourse.github.io/pull/109).

I also checked the existing PDF for two items that were not explicitly covered in the final copy-edit report:

- **PDF page 44:** The JVM properties Note and its body appear together.
- **PDF page 53:** The entire sliding-window table, including all four input/output rows, appears together.

These two pagination issues are resolved in the current rendering, although future content changes could cause them to recur.

## 4. Content and tooling cleanup

| Planned item | Status | Notes |
|---|---|---|
| Replace vague hyperlink labels | ✅ Complete | Reported examples addressed |
| Remove generic `here` link labels | ✅ Complete | No remaining matches in active manuscript |
| Repair PDF hyperlink destinations | ✅ Complete | Typst URL normalization |
| Consolidate duplicate course outline | ✅ Complete | Detailed outline resides in syllabus |
| Include Chapters 9–10 in weekly outline | ✅ Complete | Six modules totaling 14 weeks |
| Verify alignment with actual semester schedule | 🟡 Confirm | See below |
| Correct `minimum word length to be considere` | ✅ Complete | Both source and sample output corrected |
| Correct `if our app running interactively` | ✅ Complete | Grammar corrected |
| Link `orgchart.sc` and `orgchartGeneric.sc` | ✅ Complete | PDF annotations confirmed |
| Correct Läufer bibliography suffix ordering | ✅ Complete | PDF shows `n.d.-a` through `n.d.-d` in order |

The original suggestion to use Sphinx's `latex_show_urls` is **superseded**, not pending. The repository uses standalone MyST and Typst, and the underlying objective was addressed through descriptive labels and corrected PDF hyperlinks.

### Remaining confirmation: semester schedule

The approved revised allocation is implemented in:

`/Users/laufer/Work/writing/lucproglangcourse/chapters/detailedoutline.md`

| Chapters | Module | Weeks |
|---|---|---:|
| 1–3 | Business and software engineering contexts | 1 |
| 4–5 | Imperative and object-oriented programming | 2 |
| 6 | Functional programming | 4 |
| 7 | Representation and interpretation | 3 |
| 8 | Concurrent and parallel programming | 3 |
| 9–10 | Logic and other paradigms | 1 |
| | **Total** | **14** |

However, the active syllabus in `/Users/laufer/Work/writing/lucproglangcourse/chapters/syllabi/2026FallAndBeyond.md`, lines 97–106, lists assessment activities through Week 15, followed by finals in Week 16.

This is not necessarily inconsistent: the difference could represent spring break, review, or assessment time. The manuscript does not explicitly account for it.

**Recommendation:** Confirm the intended mapping between the 14 instructional weeks and the 15-week semester calendar. No restructuring is needed unless that mapping proves incorrect.

## 5. Additional observations outside the original plan

I noticed two small consistency issues during this audit. Neither was explicitly listed in the December 18 plan.

### A. Grading threshold overlap — worth fixing before publication

`/Users/laufer/Work/writing/lucproglangcourse/chapters/syllabi/2026FallAndBeyond.md`, lines 80–92:

```text
D+ 70
D 65
F < 70
```

This assigns scores from 65 through 69 to both D and F.

If D starts at 65, the likely correction is `F < 65`. This should be confirmed against your intended grading policy.

### B. Working Draft designation in the preface

The cover now correctly says **Spring 2027 Edition**, but `/Users/laufer/Work/writing/lucproglangcourse/chapters/index.md`, line 20, still contains:

> **Working Draft.** This open textbook is continuously updated.

This appears on the website and in the PDF preface. The previous cover change intentionally left interior text unchanged.

I would remove the bold **Working Draft.** prefix for consistency with the edition designation, retaining the invitation to contribute.

## 6. Recommended disposition

| Priority | Item | Recommendation |
|---|---|---|
| **P1** | Overlapping D/F grading thresholds | Confirm and correct before semester - DONE MANUALLY |
| **P2** | Preface Working Draft designation | Remove for edition consistency - DONE MANUALLY |
| **P2** | Semester calendar alignment | Confirm 14 instructional weeks |
| **P3** | D2 graduate deep dives | Defer to a future edition |
| **P4** | Revision-plan housekeeping | Archive or annotate the completed plan |

**My assessment:** The December 18 editorial roadmap is effectively complete for the Spring 2027 edition. I would not initiate another broad editorial batch. At most, I would address the two small consistency issues, confirm the calendar allocation, and leave D2 as a separate future enhancement.

No files were modified. The repository remains clean on `main` at `7efd0fe8`.
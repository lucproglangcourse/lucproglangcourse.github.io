# Updated revision plan relative to commit hash 49564f4

## 1. Structural & Pedagogical Gaps

• The "NFR Design Forces" Spine Is Still Implicit Instead of Structural:
You flagged the recurring "NFR Design Forces" opening/closing box as a key differentiator, and it isn't in the chapters yet. Right now, Chapters 4–10 open with generic definitions ("In this chapter, we discuss...") and close with "Where we go next" prose. Adding a standardized "NFR Scorecard / Design Forces" box at the start and end of each paradigm chapter—explicitly rating Testability, Reliability, Maintainability, and Constant-Space Scalability—will visibly enforce the book's thesis on every chapter boundary.
• Chapter 7 ("Program Representation and Interpretation") Still Has a Split Personality:
	• Section 7.4 (simple imperative language) was upgraded nicely with full Scala 3 enum Expr, enum Stmt, eval, and exec implementations.
	• Section 7.5 (simple imperative language with records) still relies on 1990s blue PowerPoint slide screenshots (pp. 98, 100), Java class syntax (public int firstExamScore;, p. 96), and an empty page gap on p. 100 where a slide image pushed to the next page. It stops at a GitHub link instead of showing the Scala 3 LVal / RVal evaluator.
	• Sections 7.1–7.3 (Toolchains, Lexical analysis, Syntax analysis, Semantics) are still terse bulleted slide outlines (pp. 88–90)—including "regular expressions in Java" and JavaCC—that jar sharply against the polished prose of Chapters 3–6 and 8.
• Chapter 9 (Logic) and Chapter 10 (Other Paradigms) Break the Running Example Thread:
In Chapter 10, you added a great opening table framing every paradigm around "processing a stream of incoming observations", yet the actual examples immediately revert to SELECT name FROM students, document.querySelector('button'), and X + Y #= 10. Even a 6-line Prolog rule checking sliding-window validity or a clpfd channel-allocation constraint would connect those chapters to the rest of the book.
• Missing "COMP 471 / Graduate Deep Dive" Standardization:
Sections 6.6 (F-algebras) and 6.7 (Monoids/Monads) have "aimed primarily at graduate students" notes, while Chapters 4, 5, 7, 8, 9, and 10 have no equivalent graduate extensions (e.g., subtyping variance in Ch. 5, small-step vs. big-step SOS & type soundness in Ch. 7, memory models/happens-before in Ch. 8, SLD resolution in Ch. 9).

# 2. Visual, Formatting & LaTeX Glitches (Specific Page-Level Bugs)

1. Broken/Unrendered LaTeX Math in Chapter 8 (p. 110 & p. 115):
Look closely at the PDF output on p. 110 and p. 115: \binom{i}{j} rendered literally as the text string binom i j, binom kn n, etc., and the interleaving table on p. 110 lost its grid borders and alignment (n/k n=2 n=3... floats loosely). Fix the MyST/Sphinx math role ({math} / $...$) and table markup there.
2. Legacy Blue Slide Screenshots (pp. 92, 93, 98, 100):
The dark-blue presentation slide images for SOS rules look dated and low-resolution compared to your crisp code blocks and ASCII diagrams. Replacing those 4 images with clean LaTeX inference rules (\frac{\text{premise}}{\text{conclusion}}) or styled admonition boxes will make Chapter 7 look like a typeset textbook.
3. Table Column Collision in Section 6.1.8 (pp. 63–64):
In the Examples Across Languages table (p. 63), the Java column overflows into the Scala column (Function<Integer collides with val f =, producing yanteger>). Widen the columns or wrap the Java types onto two lines.
4. Raw Backticks & Escaped Characters in Body Text:
	• p. 58:  common.Main  renders with literal double backticks.
	• p. 62: Partial functions and collect  renders with literal double backticks in the admonition title.
	• p. 146: SAC\@luc.edu and mailto:equity@luc.edu render with a literal backslash \@ and raw mailto: prefix.
5. Orphaned / Awkward Page Breaks:
	• p. 8 (Preface): Contains only two lines ("For updates, see the online edition. Course version v27sp.3") before a forced page break.
	• p. 40: The Note admonition box splits across the bottom of p. 40 (showing just the blue header bar "Note") and top of p. 41.
	• p. 49–50: The sliding-window table splits awkwardly across pp. 49–50 (2 rows on p. 49, 2 rows on p. 50).
	• p. 100: Half the page is blank because the next slide image couldn't fit.
6. Personal Local File Path in Screenshot (pp. 38–39):
The Scoverage browser screenshots show file:///Users/laufer/Work/teaching/cs371/iterators-scala/... in the address bar. Not a critical bug, though cropping out the browser URL bar looks cleaner for a published book.

## 3. Content & Tooling Cleanup

• Unclickable / Mystery Links in PDF:
Dozens of links still render as blue text with no visible URL or footnote (e.g., "see this reference" on p. 32, "this concise reference" on p. 42, "available here" on p. 48, "these developers" on p. 141). Either enable Sphinx's latex_show_urls = 'footnote' in conf.py so PDF readers see the URLs, or name the target explicitly in the prose.
• Duplicate Course Outline:
Section 1.3 (Course outline, pp. 4–5) was trimmed nicely into a narrative summary, which is much better—now Appendix 15.2 (Detailed Course Outline, pp. 147–148) holds the full weekly breakdown. Just check that the week allocations in 15.2 (1 + 2 + 4 + 4 + 3 = 14 weeks, with Logic/Other paradigms omitted from the weekly list) match your actual Spring 2027 schedule in 15.1.
• Minor Typos & Dangling References:
	• p. 44: --help output still has "minimum word length to be considere" (missing 'd', carried over from the code sample).
	• p. 45: "For example, if our app running interactively" -> "if our app is running interactively".
	• p. 56: orgchart.sc and orgchartGeneric.sc are listed as plain text rather than links, unlike the three repos above them.
	• p. 110: ... / (n!)^k has a stray line break in the text formula.
	• p. 136: Läufer, K. (n.d.-b) sorts alphabetically before (n.d.-a) in the References list.

## 4. High-Impact Next Moves (Prioritized)

If you want maximum return on effort for the next draft update on Figshare:
1. Add the "NFR Design Forces" Opening & Closing Boxes to Chapters 4–10 so the book's SE/NFR thesis visibly structures every single chapter.
2. Fix the LaTeX Rendering Bugs (latex_show_urls = 'footnote', the \binom math formatting on p. 110, the table overflow on p. 63, and the literal   `` / \@ escapes).
3. De-slide Chapter 7: Replace the four blue SOS slide images with typeset inference rules, convert Section 7.5's record syntax/example from Java to Scala 3, and expand 7.1–7.3 from bullet lists into short explanatory paragraphs.
Which of these would you like to tackle first:
• Draft the standardized "NFR Design Forces" opening & closing template boxes for Chapters 4–10
• Rewrite Chapter 7's SOS rules and record interpreter (7.4–7.5) from slide screenshots and Java into typeset rules and Scala 3
• Fix the Sphinx/MyST LaTeX markup issues (\binom math, table column widths, latex_show_urls = 'footnote', and escaped characters)
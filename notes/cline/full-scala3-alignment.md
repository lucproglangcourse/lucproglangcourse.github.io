Congrats on minting the DOI!
Looking across the lecture notes, the text is already using many Scala 3 idioms (enum, indentation-based syntax, given mentions, -Yexplicit-nulls, -language:strictEquality), but it still carries a mix of Scala 2 syntax, outdated Scala 3.2/3.4 references, and legacy Java/Scala 2 ecosystem assumptions.
Here is a concrete breakdown of where the text is not yet fully aligned with modern Scala 3 (specifically Scala 3.8/3.9 LTS conventions):

1. Scala 2 Syntax Mixed into Code Snippets & Tables

• Brace-based match and class syntax in comparison tables and examples:
	• In 3.6.1 (p. 63), the Examples Across Languages table uses Scala 2 braces for pattern matching:
x match { case 0 => 1; case n => n*fact(n-1) } instead of Scala 3 indentation syntax (x match case 0 => 1 ...).
	• In 3.5.5 (p. 58), the trait linearization snippet uses class D extends A with B with C (Scala 2 mixin syntax) rather than Scala 3’s comma-separated class D extends A, B, C (which also works cleanly with end D).
	• In 3.8.1 (p. 100), the concurrency table uses Scala 2 wildcard imports (import akka.actor._) instead of Scala 3’s * (import akka.actor.*), and brace-delimited Future { compute }.
• Old main method boilerplate vs. @main:
	• In 3.4.3 (p. 42), the script example uses def main(args: Array[String]) = println(args.toList) instead of Scala 3’s @main def run(args: String*): Unit = .... (Note that mainargs in 3.4.5 intentionally uses its own @mainargs.main annotation, which is fine, though worth distinguishing from scala.main).

2. Outdated Scala Versions, Flags & Tooling

• REPL & Scoverage Version Stamps:
	• 3.4.3 (p. 41) shows Welcome to Scala 3.2.0 in the REPL block.
	• 3.4.4 (p. 45) mentions "This works only with Scala version 3.4.2 or higher" for coverageExcludedPackages—an artifact from early Scala 3.4 adoption that can now simply be stated as standard behavior.
• Compiler Flags (-Yexplicit-nulls and strict warnings):
	• 3.4.5 (p. 48) and 3.14.1 (p. 125) mention -Yexplicit-nulls and -language:strictEquality. Depending on whether you are targeting Scala 3.8/3.9 LTS, you may want to verify the exact flag names (e.g., -Wsafe-init replacing -Ysafe-init in newer 3.x releases, and checking whether -Yexplicit-nulls has promoted or remained under -Y).
• Third-Party Library Versions:
	• 3.4.5 (p. 49) pins "com.lihaoyi" %% "mainargs" % "0.6.3" (current is 0.7.x).
	• 3.4.6 (p. 52) pins "org.slf4j" % "slf4j-simple" % "1.7.30" (SLF4J 2.x has been standard for years).
	• 3.4.3 (p. 43) pins sbt-native-packager 1.10.4 (and notes sbt 1.x commands like sbt test:console, whereas sbt 2.x uses slash syntax Test / console—notice sbt test:console and sbt test:run appear on p. 42!).
• scala-cli / Unified scala Runner:
	• 3.4.3 (p. 42) still describes running scala blah.scala as the legacy Scala 2/early-3 script runner, rather than highlighting that the modern scala CLI (scala-cli integrated as the default scala command since Scala 3.5) supports //> using dep ... directives for single-file scripts with managed dependencies! That directly solves the drawback you noted on p. 42 ("The drawback of this approach is a lack of support for managed dependencies").

3. Legacy Java & Scala 2 Ecosystem Framing

• Java-First Examples in Core Chapters:
	• 3.4.2 (pp. 40–41) introduces iteration and word frequency in Java first (Iterator<String>, forEachRemaining, int[] sum = {0}), then translates to Scala.
	• 3.4.8 (pp. 54–55) and 3.5.2 (pp. 57–58) present the entire testable sliding-queue evolution (OutputObserver, Consumer<Queue<String>>, OutputToList) in Java, leaving students without an idiomatic Scala 3 version (using enum or function types Queue[String] => Unit / SAM traits).
	• 3.7.4 (pp. 89–90) describes the store M in terms of Java-style mutable variable objects (v.get(), v.set(int i)).
• Scala 2 Era Resources & Libraries:
	• 3.13.5 (pp. 123–124) still lists Twitter Scala School (2011, Scala 2), A Scala Tutorial for Java programmers (2006), Neophyte's Guide to Scala (2012, Scala 2), and Scala Exercises by 47 Degrees (largely unmaintained Scala 2.13), even though you added a helpful [Scala 3] caveat note at the top.
	• 3.8.9 (p. 109) still lists Akka and RxScala (which died in Scala 2.12/2.13) in the outline and Further Reading (3.8.10, p. 110).
	• 3.6.6 (pp. 82–83) writes Fix manually without Scala 3 opaque type (which makes Fix[F] zero-overhead at runtime in Scala 3!).

4. Missing Scala 3 Pedagogical Features

If you want the book to showcase Scala 3 as a flagship multiparadigm language, three small additions would make a huge difference:
1. opaque type for Zero-Cost Abstractions: Great in OO/Domain Modeling (3.5.4) for type-safe units (e.g., FrequencyHz, WardId, Latitude) and in FP (3.6.6) for opaque type Fix[F[_]] = F[Fix[F]].
2. given / using & derives: Mentioned briefly in passing (p. 59 deriving CanEqual, p. 101 given instances), but never explicitly introduced in 3.5.4 or 3.6.7 alongside Monoid and Monad typeclasses.
3. scala CLI (//> using) in 3.4.3: Showing how a single .scala file can declare dependencies (//> using dep "com.lihaoyi::mainargs:0.7.8") bridges the gap between the REPL and a full sbt project.
Would you like to:
• Rewrite the Java-based sections (3.4.2, 3.4.8, 3.5.2) into idiomatic Scala 3 while keeping Java only in the cross-language comparison tables
• Audit and modernize all build.sbt, sbt 2.x slash-syntax (Test / console), and Scala 3.8/3.9 CLI snippets across Chapters 3.4 and 3.14
• Draft a concise "Scala 3 Idioms" subsection (enum, opaque type, given/using, derives, scala CLI directives) for Chapter 3.5.4 or 3.6

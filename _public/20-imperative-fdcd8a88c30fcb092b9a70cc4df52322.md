# The Imperative Programming Paradigm

In this chapter, we discuss the *imperative programming paradigm* with examples in Scala.
To differentiate this from the object-oriented paradigm in practice, we define imperative code to mean code that uses a language's mutable named state (variables) and control-flow constructs (conditionals, loops, procedural abstraction) along with its built-in types, including primitive types and built-in type abstractions for strings, collections, input/output, and other general-purpose building blocks.
By contrast, we define object-oriented code to mean code that includes definitions of domain models or other new application-specific abstractions, or uses object-oriented frameworks (as opposed to lower-level, general-purpose object-oriented libraries).

**Building on what you already know.** You may have learned to program in Python, Java, or another language. We'll start with familiar ideas—loops, assignment, and mutable state—and see how Scala expresses them. The Python and Java comparisons are optional; the running examples are in Scala. After using Scala in imperative and object-oriented styles, we'll keep the language fixed as we shift to functional programming. That way we can see which changes come from the paradigm rather than the syntax.

:::{note}
Arguably, this definition of the imperative paradigm may be closer to a definition of the *scripting style* because most imperative languages do provide mechanisms for introducing new type abstractions.
For pedagogical reasons, we will still discuss those capabilities the next chapter as part of the object-oriented paradigm.
:::

:::{note} NFR Design Forces
- **Testability:** Can we check the window updates without driving the console?
- **Reliability:** What does the type of a counter tell us, and what must we know about its range and update order?
- **Maintainability:** Where would we change the window policy without changing input or output?
- **Constant-space scalability:** What must remain in memory after each word is processed?
:::

## Core elements

The imperative paradigm is characterized by *commands that change a program's state*.
A program in this style specifies *how* to achieve a desired result, step by step,
through a sequence of statements that manipulate named mutable state.

This paradigm is closely tied to and naturally supported by the von Neumann machine architecture, where a processor fetches instructions and data from a memory, operates on the data, and writes the results back into memory. Computation is accomplished by making small incremental changes in the global memory. For more details, see [von Neumann machines and their limits](https://unoapi.org/05-parallel/parallel.html#von-neumann-machines-and-their-limits).

### Named Mutable State

- **Variables** are identifiers bound to memory locations whose contents can be updated.
- **State** refers to the current values of all variables at a given point in time.
- State changes are performed through assignment statements.

### Control Flow

- **Sequential execution**: statements run one after another in order.
- **Branching**: conditional statements choose between alternative paths.
- **Repetition/Iteration**: loops repeat computations until conditions are met.

### Procedural Abstraction

- **Procedures, functions, and methods** group statements into reusable units.

- **Parameter passing** mechanisms:

  - *Call by value*: actual argument evaluated and copied into the formal parameter.
  - *Call by reference*: actual argument passed as an address, allowing mutation.
  - *Call by name*: actual argument expression substituted into the procedure body (rare, but historically important, e.g., Algol 60).

### Other Elements

- **Block structure and scope**: delimit visibility and lifetime of variables.
- **Side effects**: operations that modify state beyond returning values.
- **I/O as imperative commands**: reading/writing inherently changes program state.

### Examples Across Languages

```{list-table}
:header-rows: 1

* - Element
  - C
  - Java
  - Scala
  - Python
* - Named mutable state
  - `int x = 0; x = 5;`
  - `int x = 0; x = 5;`
  - `var x = 0; x = 5`
  - `x = 0; x = 5`
* - Sequential execution
  - `x = 1; y = 2;`
  - `x = 1; y = 2;`
  - `val a = 1; val b = 2`
  - `a = 1; b = 2`
* - Branching
  - `if (x > 0) {...} else {...}`
  - `if (x > 0) {...} else {...}`
  - `if x > 0 then ... else ...`
  - `if x > 0:`
        ...
    `else:`
        ...
* - Switching
  - `switch (x) { case 1: ...; break; default: ...; }`
  - `switch (x) { case 1: ...; break; default: ...; }`
  - `x match`
      `case 1 => ...`
      `case _ => ...`
  - `match x:`
      `case 1: ...`
      `case _: ...`
* - Iteration
  - `for (i=0;i<n;i++) {...}`
  - `for (int i=0;i<n;i++) {...}`
  - `for i <- 0 until n do ...`
  - `for i in range(n): ...`
* - Procedure / method
  - `int f(int x){ return x+1; }`
  - `int f(int x){ return x+1; }`
  - `def f(x:Int) = x+1`
  - `def f(x): return x+1`
* - Call by value
  - Default (`f(x)`)
  - Default (`f(x)`)
  - Default (`f(x)`)
  - Default (`f(x)`)
* - Call by reference
  - Pointers (`f(&x)`)
  - Not supported (simulated with mutable objects)
  - Not supported (`var` parameters removed in Scala 3)
  - Not supported (mutable objects simulate)
* - Call by name
  - Not directly supported (simulated with macros)
  - Not supported
  - `def f(x: => Int)` (lazy eval of argument)
  - Not supported
* - Scope
  - `{ int y = 0; }`
  - `{ int y = 0; }`
  - Indentation-based block
  - Indentation-based block
* - Side effect
  - `x++`
  - `x++`
  - `x += 1`
  - `x += 1`
```

### Discussion

Imperative constructs form the foundation of nearly all mainstream programming languages, even those that emphasize other paradigms.
They provide a natural model of computation as a *state machine*: a program moves from one state to the next through explicit updates governed by control flow.

## Solving problems using built-in types and behaviors

In this section, we'll focus on solving problems using Scala's built-in types and behaviors.
As do other languages, Scala provides an extensive library of predefined types and (generic) type constructors along with a rich set of behaviors.

By using Scala like a scripting language (such as Python or Ruby), one can solve many problems without even defining custom algebraic data types, except perhaps the occasional tuple, a lightweight aggregation of heterogeneous types based on the Cartesian product.

### Examples

Suppose we want the average length of the strings in a nonempty input. Here's the Scala version first. The loop keeps a running total and a count, so it doesn't have to save the strings. We use simple ASCII strings so the examples agree on what counts as one character.

```scala
val incoming = Iterator("hello", "world", "what", "up")
var sum = 0
var count = 0

for s <- incoming do
  sum += s.length
  count += 1

val result = sum.toDouble / count // 4.0
```

In Python, the same loop uses `for ... in` and `len`:

```python
incoming = iter(("hello", "world", "what", "up"))
total = 0
count = 0
for s in incoming:
    total += len(s)
    count += 1
result = total / count
```

In Java, we can drive the iterator explicitly with `hasNext()` and `next()`:

```java
final var incoming = java.util.List.of("hello", "world", "what", "up").iterator();
var sum = 0;
var count = 0;
while (incoming.hasNext()) {
  sum += incoming.next().length();
  count += 1;
}
final var result = (double) sum / count;
```

The algorithm transfers unchanged; the declarations don't. Scala infers the type of both `val` and `var`: `val` prevents reassignment and `var` allows it. Java's `var` asks for type inference; `final` separately prevents reassignment. Unlike ordinary Python assignment, Scala's inferred type is checked at compile time: `sum` starts as an `Int` and cannot later hold a string. Also note the explicit conversion before dividing: `/` on two `Int` values in Scala truncates, unlike Python's `/`.

All three versions consume a one-pass iterator. If you tried to compute the count in a second pass over the same iterator, it would already be exhausted. We'll revisit this in chapter [](40-functional.md).

For a *word-frequency histogram*, we can keep a mutable map instead of two counters. Like a Python dictionary or a Java map, it lets us update the count for one word at a time:

```scala
val lines = scala.io.Source.stdin.getLines()
val words = lines.flatMap(l => l.split("(?U)[^\\p{Alpha}0-9']+"))
val freq = scala.collection.mutable.Map.empty[String, Int]

for w <- words if w.nonEmpty do
  val word = w.toLowerCase(java.util.Locale.ROOT)
  freq(word) = freq.getOrElse(word, 0) + 1

for (word, count) <- freq do
  println(s"$word: $count")
```

These examples illustrate how to use imperative programming constructs along with built-in types and behaviors to solve problems effectively.
In chapter [](40-functional.md), we will explore how to define custom types and abstractions to model more complex domains and problems.

## Options for running Scala code

In this section, we discuss the different options for running Scala code, including applications and tests.

- The simplest way to run Scala code fragments is through the Scala 3.9.0 LTS REPL (read-eval-print loop).
  Launch `scala` and evaluate definitions and expressions:

  ```scala
  scala> 3 + 4
  val res0: Int = 7

  scala> def f(x: Int) = x + 2
  def f(x: Int): Int

  scala> f(3)
  val res1: Int = 5

  scala> val z = f(4)
  val z: Int = 6

  scala> Seq(1, 2, 3).map(f)
  val res2: Seq[Int] = List(3, 4, 5)
  ```

  This is a very effective, painless way to conduct initial explorations.

  With the unified `scala` CLI built into Scala 3.9.0 LTS, you can also run single-file programs directly—including optional command-line arguments and *managed dependencies* declared via `//> using` directives:

  ```scala
  //> using scala 3.9.0
  @main def run(args: String*): Unit = println(args.toList)
  ```

  ```bash
  $ scala run blah.scala -- 1 2 3
  List(1, 2, 3)
  ```

  If a single-file script needs an external library (such as `mainargs`), add a `//> using dep "com.lihaoyi::mainargs:0.7.8"` directive at the top of the file.
  Managing the Scala/Java classpath manually is discouraged; for multi-file projects, use `sbt` as discussed below.

- In a Scala IDE such as IntelliJ IDEA, we can run Scala applications (classes/objects with a `main` method) and Scala tests from within the IDE. To pass command-line arguments to an application, we have to create a suitable run configuration.

- It is best to use [sbt](https://www.scala-sbt.org/) (the Scala Build Tool) for multi-file projects with external dependencies because of sbt's ability to manage dependencies, builds, and tests declaratively (using slash syntax for scoped tasks):

  ```bash
  $ sbt test
  $ sbt run
  $ sbt "run arg1 arg2 ..."
  $ sbt "runMain my.pkg.Main arg1 arg2 ..."
  $ sbt "Test / run"
  ```

  In addition, sbt allows you to start a REPL that exposes the code in your project and its managed dependencies.
  This is the preferred way to explore existing libraries:

  ```bash
  $ sbt console
  ```

  You can also pull in the additional dependencies from the test scope:

  ```bash
  $ sbt "Test / console"
  ```

  If you want to bypass your own code in case of, say, compile-time errors, you can use one of these tasks:

  ```bash
  $ sbt consoleQuick
  $ sbt "Test / consoleQuick"
  ```

  In conjunction with a [text editor](https://www.gnu.org/software/emacs), sbt's [triggered execution](https://www.scala-sbt.org/1.x/docs/Triggered-Execution.html) for testing will significantly shorten the edit-compile-run/test cycle, for example:

  ```bash
  $ sbt
  ...
  > ~ test
  ```

- In general, irrespective of your choice of development environment, a convenient way to do exploratory programming beyond the basic REPL is to start with a single test.
  There, you can develop your ideas and interact with the library APIs you want to explore.
  For simple testing, you can intersperse assertions within your code or use the testing support provided by the chosen testing framework, such as [MUnit](https://scalameta.org/munit/) (with [ScalaCheck](https://scalacheck.org/) for property-based tests).
  So you can start exploring something in a test and then move it into your production code (`main` folder) when appropriate.
  [The list performance example](https://github.com/lucproglangcourse/cs2-listperformance-scala/blob/main/src/test/scala/cs271/lab/list/TestList.scala) illustrates this approach.

- Finally, to turn an sbt-based Scala application into a script (command-line application) you can run outside sbt, you can use the [sbt-native-packager](https://github.com/sbt/sbt-native-packager) plugin.
  To use this plugin, add this line to the end of `build.sbt`:

  ```bash
  enablePlugins(JavaAppPackaging)
  ```

  and this one to `project/plugins.sbt`:

  ```scala
  addSbtPlugin("com.github.sbt" % "sbt-native-packager" % "1.10.4")
  ```

  :::{note}
  Always check the [sbt-native-packager releases page](https://github.com/sbt/sbt-native-packager/releases) for the current version, as it updates frequently.
  :::

  Then, after any change to your sources, you can create/update the script and run it from the command line like so:

  ```bash
  $ sbt stage
  ...
  $ ./target/universal/stage/bin/myapp-scala arg1 arg2 ...
  ```

## Techniques for testing Scala code

Testing is an important, widely used practice within the software development lifecycle (SDLC).
There are various basic techniques and libraries/frameworks for testing Scala code.

The simplest way is to intersperse assertions within your code.
This is particularly effective for scripts and worksheets:

```scala
val l = List(1, 2, 3)
assert(l.contains(2))
```

The following testing libraries/frameworks work well with Scala.

- [MUnit](https://scalameta.org/munit/) is the primary testing library used in this course; it offers concise, readable assertions and clean Scala 3 integration, including property-based testing via `munit-scalacheck`.
- [ScalaCheck](https://scalacheck.org/) is a testing framework for Scala that emphasizes property-based testing, including universally quantified properties, such as "for all lists `x` and `y`, the value of `(x ++ y).length` is equal to `x.length + y.length`".
- The familiar [JUnit](https://junit.org/) can be used directly.
- [ScalaTest](https://www.scalatest.org/) is a widely used testing framework for Scala supporting multiple test styles, including behavior-driven design and ScalaCheck integration.
- [specs2](https://etorreborre.github.io/specs2/) is a specification-based testing library that also supports integration with ScalaCheck.

The [echotest](https://github.com/lucproglangcourse/echotest-scala) example shows some of these libraries in action.

For faster turnaround during development, we can combine these techniques with [triggered execution](https://www.scala-sbt.org/1.x/docs/Triggered-Execution.html).

### Measuring code coverage

The *code coverage* of your tests indicates how thoroughly you're testing.
Typically, you would use the [sbt scoverage plugin](https://github.com/scoverage/sbt-scoverage) to measure what percentage of your main code are covered by your tests.

```bash
$ sbt clean coverage test coverageReport
```

Once these tasks complete, you should see the coverage percentages toward the end of the terminal output,

```bash
[info] Statement coverage.: 50.91%
[info] Branch coverage....: 50.00%
```

and your test reports should then be available at

```bash
target/scala-*/scoverage-report/index.html
```

When you open this file in your web browser (or preview it in GitHub Codespaces using the [Live Preview extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode.live-server)), you will see a navigable visualization of the code coverage report.

```{image} images/ScoverageOverview.png
```

Here you can drill into specific packages and classes.
When looking at a class, you can switch between the source code view and an abstract statement view.

```{image} images/ScoverageCode.png
```

```{image} images/ScoverageStatements.png
```

If your coverage percentages appear low, you can make them more accurate by excluding classes you are not testing programmatically, such as those focused on providing a main method responsible mostly for I/O (check `project/plugins.sbt` to make sure you're running a current version of the `sbt-scoverage` plugin):

```scala
coverageExcludedPackages := """.*\.simple\..*;.*\.common.*;.*\.Main;benchmark\..*"""
```

Additional information on testing is available in the corresponding section of the [COMP 335/435: Formal Methods lecture notes](https://lucformalmethodscourse.github.io/30-testing.html).

### End-to-end application testing

Besides the familiar styles of unit testing, one could attempt to automate the process of end-to-end application testing.
One approach would be to use shell scripts in conjunction with sample input and expected output files;
after running the application on the sample input, one could use a `diff` utility to compare the actual output to the expected output.

This approach adds complexity in terms of maintaining an additional set of data files, however, and it is brittle in that the test may no longer be valid after changes in the output format of the application under test.
Therefore, it is usually preferable to use the unit testing techniques described above at the data structure level as opposed to comparing formatted output.

On the other hand, if one really wants to test the I/O code, one could set up programmatic end-to-end application tests as part of an automated test suite by redirecting the standard input and output to in-memory streams one can populate or examine programmatically.
This approach appears to work within IDEs such as IntelliJ but not in a standalone invocation of sbt.

```scala
@Test
def testMainEndToEnd: Unit =
  val ba = new ByteArrayOutputStream
  val os = new PrintStream(ba)
  System.setOut(os) // redirect stdout to the in-memory stream
  main.Main.main(Array.empty[String])
  val lines =
    import scala.language.unsafeNulls
    ba.toString.lines.toList.asScala
  assertEquals("hello", lines(0))
  assertEquals("hello hello", lines(1))
```

## The role of command-line applications

Command-line applications have always been an important part of the UNIX environment.
Each application typically focuses on a specific task, and several applications can be composed to solve a more complex task.

The typical command-line application interacts with its environment in the following ways:

- *environment variables* defined in your system
- zero or more application-specific *command-line arguments* for passing options to the application: `app arg1 arg2 ...`
- *standard input* (stdin) for reading the input data
- *standard output* (stdout) for writing the output data
- *standard error* (stderr) for displaying error messages separately from the output data

From a Scala perspective, environment variables are accessible via the predefined `sys.env` map, e.g., `sys.env("HOME")`, and command-line arguments are accessible via the main method's argument `args` (a string array).
Similar mechanisms are available in Java and other JVM languages.

:::{note}
In addition, languages running on a Java Virtual Machine (JVM) support *properties* defined through command-line arguments of the form `-Dmy.prop=someValue` and accessible via, e.g., `sys.props("my.prop")`.
:::

Applications that read and write from and to the standard data streams can function as composable building blocks using UNIX pipes.
Using these standard I/O mechanisms is much more flexible than reading from or writing to specific files whose names are hardcoded in the program.

E.g., the `yes` command outputs its arguments forever on consecutive output lines,
the `head` command outputs a finite prefix of its input,
and the `wc` command counts the number of characters, words, or lines:

```bash
$ yes hello | head -n 10 | wc -l
```

You may wonder how the upstream (left) stages in the pipeline know when to terminate.
Concretely, how does the `yes` command know to terminate after `head` reads the first ten lines.
When `head` is done after reading and passing through the specified number of lines, it closes its input stream, and `yes` will receive an error signal called `SIGPIPE` when it tries to write further data to that stream.
The default response to this error signal is termination.
For more details on `SIGPIPE`, see [this StackExchange response](https://unix.stackexchange.com/a/84828).

We can also use the control structures built into the shell. E.g., the following loop prints an infinite sequence of consecutive integers starting from 0:

```bash
$ n=0 ; while :; do echo $n ; ((n=n+1)) ; done
```

These techniques are useful for producing test data for our own applications.
To this end, we can redirect output to a newly created file using this syntax:

```bash
$ n=0 ; while :; do echo $n ; ((n=n+1)) ; done > testdata.txt
```

If `testdata.txt` already exists, it will be overwritten when using this syntax.
We can also append to an existing file:

```bash
$ ... >> testdata.txt
```

Similarly, we can redirect input from a file using this notation:

```bash
$ wc -l < testdata.txt
```

There is a close relationship between UNIX pipes and functional programming: When viewing a command-line application as a function that transforms its input to its output, UNIX pipes correspond to function composition. The pipeline `p | q` corresponds to the function composition `q o p`.

### Command-line applications in Scala

The following techniques are useful for creating command-line applications in Scala.
As in Java, command-line arguments are available to a Scala application as `args` of type `Array[String]`.

We can read the standard input as lines using this iterator:

```scala
val lines = scala.io.Source.stdin.getLines()
```

This gives you an iterator of strings with each item representing one line. When the iterator has no more items, you are done reading all the input. (See also [Alvin Alexander's Scala Cookbook guide to reading text files](https://alvinalexander.com/scala/how-to-open-read-text-files-in-scala-cookbook-examples).)

### The role of EOF (end of file)

When reading from a file, the iterator naturally exhausts itself when the end of the file is reached.
When reading from an interactive terminal, the user signals end-of-input by pressing **Ctrl-D** (Unix/macOS) or **Ctrl-Z** (Windows), which sends an *EOF* (end-of-file) marker to the standard input stream.
This is the standard Unix convention for signaling "I am done providing input."

In batch pipelines, EOF is sent automatically when the upstream data source closes its output.
For example, when you run:

```bash
$ echo -e "hello\nworld" | myapp
```

the shell closes the pipe—and thus sends EOF—as soon as `echo` finishes writing.
Your Scala app's `getLines()` iterator will then return `false` from `hasNext` and the reading loop terminates cleanly.

A common mistake is to assume that reading "nothing" means EOF; in fact, an empty line is still a valid line (an empty string), and only the exhaustion of the iterator signals EOF.

To break this iterator of lines down into an iterator of words, we can use this recipe:

```scala
val words =
  import scala.language.unsafeNulls
  lines.flatMap(l => l.split("(?U)[^\\p{Alpha}0-9']+"))
```

(We'll discuss `flatMap` in detail later.)

The result of `l.split(regex)` is an array of strings, where some of the strings or the entire array could possibly be `null` because `split` is a Java method, where the stated `String` type really means `String` or `null`.
While `flatMap` is supposed to preserve the element type of the transformed iterator, splitting the lines in this way could introduce `null` references.
Because we require [explicit typing of null references](https://docs.scala-lang.org/scala3/reference/other-new-features/explicit-nulls.html) (by adding `"-Yexplicit-nulls"` to the compiler options in `build.sbt`), the Scala compiler considers this code incorrect and indicates an error unless we enable this potentially unsafe use of implicit null references.

*To keep null safety in place as widely as possible, it is best to keep this import local to the block(s) performing IO code.
In some cases, it is more convenient to use the* `.nn` *extension method to disable null safety for a single expression, e.g.,*

```scala
System.err.nn.println("D'oh!")
```

By default, the Java virtual machine converts the `SIGPIPE` error signal to an `IOException`.
In Scala, `print` and `println` print to stdout, which is an instance of `PrintStream`.
This class converts any `IOException` to a boolean flag accessible through its `checkError()` method.
(See also [this Stack Overflow discussion on JVM SIGPIPE handling](https://stackoverflow.com/questions/62658078/jvm-not-killed-on-sigpipe) for more details.)

Therefore, to use a Scala (or Java) command-line application in a UNIX pipeline as an upstream component that produces an unbounded (potentially infinite) output sequence, we have to monitor this flag when printing to stdout and, if necessary, terminate execution.

For example, this program reads one line at a time and prints the line count along with the line read.
After printing, it checks whether an error occurred and, if necessary, terminates execution by exiting the program:

```scala
var count = 0
for line <- lines do
  count += 1
  println((count, line))
  if scala.sys.process.stdout.checkError() then sys.exit(1)
```

### Command-line argument parsing

A common concern when developing command-line applications is argument and option parsing.
As briefly mentioned above, arguments and options are application-specific settings we can pass an application in the form `app arg1 arg2 ...` at the time when we're invoking the application.
Importantly, these settings are separate from the application's input data.

E.g., in our [sliding queue example](https://github.com/lucproglangcourse/consoleapp-java), we keep a sliding queue of the n most recent words read from the input;
therefore, when invoking this application, we need to choose a specific value for n.
This is something we would typically use command-line arguments for.

Since the C language days, applications have received their command-line arguments as an array of strings;
this is still the case in the Java/Scala world, where the main entry point receives the command-line arguments as a string array.
We can examine these arguments programmatically, make sure there are the correct number of them, convert them to numbers as needed, etc.

```java
// perform argument validity checking
if (args.length > 1) {
  System.err.println(
      "usage: ./target/universal/stage/bin/consoleapp [ last_n_words ]");
  System.exit(2);
}
// ...
if (args.length == 1) {
  lastNWords = Integer.parseInt(args[0]);
  if (lastNWords < 1) {
    throw new NumberFormatException();
  }
}
```

Command-line arguments are very widely used, but it quickly becomes tedious to handle them when more than one or two arguments are required and when we want to have *named* arguments instead of position-based ones so we can provide them in any order.
Unsurprisingly, as is the case for many common tasks or concerns not addressed by the standard library bundled with the language SDK, there are third-party libraries for handling command-line argument parsing.

For example, we can use Li Haoyi's [mainargs](https://github.com/com-lihaoyi/mainargs) library by declaring this dependency in our build configuration

```scala
"com.lihaoyi" %% "mainargs" % "0.7.8",
```

and

```scala
import mainargs.{main, arg, ParserForMethods, Flag}

// ...

// external entry point into Scala application
def main(args: Array[String]): Unit =
  ParserForMethods(this).runOrExit(args.toIndexedSeq)

// internal main method with arguments annotated for parsing
@main
def run(
  @arg(short = 'c', doc = "size of the sliding word cloud")
  cloudSize: Int = 10,
  @arg(short = 'l', doc = "minimum word length to be considered")
  minLength: Int = 6,
  @arg(short = 'w', doc = "size of the sliding FIFO queue")
  windowSize: Int = 1000,
  @arg(short = 's', doc = "number of steps between word cloud updates")
  everyKSteps: Int = 10,
  @arg(short = 'f', doc = "minimum frequency for inclusion in the cloud")
  minFrequency: Int = 3
) =
  logger.debug(
    f"howMany=$cloudSize minLength=$minLength lastNWords=$windowSize " +
      f"everyKSteps=$everyKSteps minFrequency=$minFrequency"
  )
  // ...
```

Based on the formal argument names and their `@arg` annotations, the library generates a parser that looks for the arguments based on their long or short names and associated values;
arguments can have default values.
In addition, the generated code can handle a `--help` option, which prints a UNIX-style usage summary.

```bash
$ ./target/universal/stage/bin/myapp -- --help
run
  -c --cloud-size <int>     size of the sliding word cloud
  -l --min-length <int>     minimum word length to be considered
  -w --window-size <int>    size of the sliding FIFO queue
  -s --every-ksteps <int>   number of steps between word cloud updates
  -f --min-frequency <int>  minimum frequency for a word to be included in the cloud
```

For example, we could run the application with these arguments:

```bash
$ ./target/universal/stage/bin/myapp -- -c 3 -l 2 -w 5
```

### Determining whether an app is running interactively

In some cases, it's convenient to determine programmatically whether our command-line app is running interactively, i.e., reading from the console, or running in batch mode, where its standard input has been redirected from a file.
For example, if our app is running interactively, we might automatically want to prompt the user for console input.

We can use this technique to determine whether stdin is coming from the console.

```scala
private def isInputFromTerminal: Boolean =
  System.console() != null ||
    System.getProperty("os.name").nn.toLowerCase.nn.contains("windows") &&
      sys.process.stdin.available() == 0
```

:::{note}
The `isInputFromTerminal` function works on macOS and Linux. On Windows, terminal detection via `System.console()` behaves similarly for the JVM, but ANSI escape codes (used for progress bars and coloured output) require either Windows Terminal or a [Jansi](https://github.com/fusesource/jansi)-enabled environment. For portable behaviour, consider the [junixsocket](https://kohlschutter.github.io/junixsocket/) or [jline](https://github.com/jline/jline3) libraries, which abstract over platform differences.
:::

### Allowing the user to edit their input

Many REPLs, including the Python and Scala ones, allow the user to edit their input in various ways, including scrolling through the input history using the up and down arrows, adding or deleting characters from the input line, etc.

To add this capability to a Java- or Scala-based command-line app, we can use the [JLine library](https://github.com/jline/jline3), which is the Java equivalent of the [GNU Readline library](https://en.wikipedia.org/wiki/GNU_Readline).
If you want to make your command-line app convenient to use and give it a professional touch, consider using JLine instead of basic console input.

To use JLine, add it to your `build.sbt`:

```
"org.jline" % "jline" % "4.0.9"
```

Here is a minimal example that uses JLine to read lines with an editable prompt in Scala:

```scala
import org.jline.reader.LineReaderBuilder
import org.jline.terminal.TerminalBuilder

import scala.util.Success
import scala.util.Try

val terminal = TerminalBuilder.builder().system(true).build()
val reader = LineReaderBuilder.builder().terminal(terminal).build()

Iterator.continually:
  Try(reader.readLine("Whatcha got? "))
.takeWhile:
  line => line.isSuccess
.foreach:
  case Success(line) => println(s"You said: $line")
```

The `Try` wrapper around `readLine` ensures that an `EndOfFileException` (thrown when the user presses Ctrl-D / EOF) causes the iterator to stop cleanly via `takeWhile`.
JLine automatically suppresses the prompt when stdin is redirected from a file or pipe, so this code works correctly in both interactive and batch modes.

### Finding good third-party libraries

For most programming languages, platforms, and other ecosystems, there are lists of "awesome" libraries and tools.
For a particular language, search for "awesome" followed by the name of the language.

In Scala's case, we would come across the [Awesome Scala](https://github.com/lauris/awesome-scala) curated list.

Within it, we can then look for the desired concern or purpose, such as "command line interfaces", where we find mainargs among several other choices.
It can be hard to choose a specific library;
some typical criteria are:

> - ease of use
> - quality of documentation
> - popularity
> - active development status
> - code quality
> - number of dependencies (lower is usually better)
> - security (absence of known vulnerabilities)

## The role of logging

Logging is a common dynamic nonfunctional requirement that is useful throughout the lifecycle of a system.
Logging can be challenging because it is a cross-cutting concern that arises throughout the codebase.

In its simplest form, logging can consist of ordinary print statements, preferably to the *standard error* stream (`stderr`):

```scala
System.err.println("something went wrong: " + anObject)
```

This allows displaying (or redirecting) error messages separately from output data.

For more complex projects, it is advantageous to be able to configure logging centrally, such as suppressing log messages below a certain [log level](https://stackoverflow.com/questions/2031163/when-to-use-the-different-log-levels) indicating the severity of the message, configuring the destination of the log messages, or disabling logging altogether.

*Logging frameworks* have arisen to address this need.
Modern logging frameworks have very low performance overhead and are a convenient and effective way to achieve professional-grade [separation of concerns](https://en.wikipedia.org/wiki/Separation_of_concerns) with respect to logging.

Proper logging is perhaps more important in applications where one doesn't normally see the console output, such as apps with a graphical user interface and back-end server apps.
In those cases, logging allows ongoing monitoring of app progress, as well as error analysis if something isn't working.

### Logging in Scala

A popular choice found on the [Awesome Scala](https://github.com/lauris/awesome-scala) list, the [log4s](https://github.com/Log4s/log4s) wrapper provides a convenient logging mechanism for Scala.
To use log4s minimally, the following steps are required:

- Add external dependencies for log4s and a simple slf4j backend implementation:

  ```scala
  "org.log4s" %% "log4s" % "1.10.0",
  "org.slf4j" % "slf4j-simple" % "2.0.20"
  ```

- If you require a more verbose (lower severity) log level than the default of `INFO`, such as `DEBUG`, add a configuration file `src/main/resources/simplelogger.properties` with contents:

  ```scala
  org.slf4j.simpleLogger.defaultLogLevel = debug
  ```

- Now you are ready to access and use your logger:

  ```scala
  private val logger =
    import scala.language.unsafeNulls
    org.log4s.getLogger
  // ...
  logger.debug(
    f"howMany = $howMany minLength = $minLength lastNWords = $lastNWords"
  )
  ```

  This produces informative debugging output such as:

  ```bash
  [main] DEBUG edu.luc.cs.cs371.topwords.TopWords - \
    howMany = 10 minLength = 6 lastNWords = 1000
  ```

### Reporting progress in console applications

For long-running console applications—such as those processing large files or performing iterative computations—it is useful to report progress to the user so they know the application is alive and can estimate how much longer it will take.

The simplest form of progress reporting is to print periodic updates to `stderr`:

```scala
var count = 0
for item <- items do
  count += 1
  if count % 1000 == 0 then System.err.println(s"Processed $count items so far...")
  // process item ...
```

For a more polished, terminal-aware progress bar, the [progressbar](https://github.com/ctongfei/progressbar) library provides a convenient solution.
It displays a live-updating progress bar on the terminal but suppresses it automatically when output is redirected (non-interactive mode).

Add the dependency to your `build.sbt`:

```
"me.tongfei" % "progressbar" % "0.10.1"
```

Then use it as follows:

```scala
import me.tongfei.progressbar.ProgressBar

val pb = ProgressBar("Processing", items.size.toLong)
for item <- items do
  pb.step()
  // process item ...
pb.close()
```

An example of progress reporting for a Monte Carlo simulation (where the total number of steps is known) can be found [here](https://github.com/LoyolaChicagoBooks/introds-scala-examples/blob/main/montecarlo-scala/GenerateDarts.scala#L28).

(subsecconstantspace)=
## The importance of constant-space complexity

Common application scenarios involve processing large volumes of input data or indefinite input streams, e.g., sensor data from an internet-of-things device.
To achieve the nonfunctional requirements of reliability/availability and scalability for such applications, it is critical to ensure that the application does not exceed a constant memory footprint during its execution.
*These considerations apply to any potentially long-running application, be it a command-line app, mobile app, or back-end service.*

### Using iterators to represent indefinite input

In these scenarios, it is common to process an indefinite number of input items, one at a time, as long as more items are available from the input.
Concretely, whenever possible, this means reading and processing one input item at a time and then forgetting about it, rather than first storing the entire input in memory and then processing it in bulk.
This version of a program that echoes back and counts its input lines has constant-space complexity:

```scala
var count = 0
for line <- lines do
  count += 1
  println(line)
  if scala.sys.process.stdout.checkError() then sys.exit(1)
println(line + " lines counted")
```

By contrast, this version has linear-space complexity and may run out of space on a large volume of input data:

```scala
var count = 0
val listOfLines = lines.toList
for line <- listOfLines do
  count += 1
  println(line)
  if scala.sys.process.stdout.checkError() then sys.exit(1)
println(line + " lines counted")
```

In sum, to achieve constant-space complexity, it is usually best to represent the input data as an iterator instead of converting it to an in-memory collection such as a list.
Iterators support most of the same behaviors as in-memory collections.

### Monitoring a program's memory footprint over time

To monitor a program's memory footprint over time, we would typically use a heap profiler.
For programs running in the Java Virtual Machine (JVM), we can use the standalone version of VisualVM.

For example, the following heap profile (upper right section of the screenshot) shows a flat sawtooth pattern, suggesting constant space complexity even as we are processing more and more input items.
By contrast, if the sawtooth pattern were sloping upward over time, space complexity would increase as we are processing our input, suggesting some function that grows in terms of the input size n.

```{image} images/heapprofile.png
```

When working in a command-line environment, we can also use an interactive process viewer, such as `htop`, to monitor a program's memory footprint over time.

## Making command-line applications testable again

Recognizing the importance of *testability* as a static nonfunctional requirement, we'd like to make our command-line applications testable.
While we could use other command-line tools to set up automatic testing of the end-to-end functionality of our applications, we would also like to unit-test the logical functionality of our applications in isolation from input/output code.

A key barrier to achieving this goal is the tangling (interweaving) of logical functionality and input/output in our code, i.e., there is a lack of separation of these two concerns.
To see how different paradigms resolve this tension, we will carry a single *sliding-window* application across Chapters 4, 5, and 6.

(sliding-window-specification)=
### Shared sliding-window specification

Keeping a single behavioral specification fixed across all three implementations gives us an *external oracle* against *requirement drift* (see [](15-ai.md)): we want to change the programming paradigm, not the problem being solved.

For a positive window `capacity` (for example, `3`), the application consumes a sequence of whitespace-separated words and emits the updated window after each word. With input `asdf`, `qwer`, `oiui`, `zxcv`:

| Incoming word | Expected window |
|---|---|
| `asdf` | `asdf` |
| `qwer` | `asdf, qwer` |
| `oiui` | `asdf, qwer, oiui` |
| `zxcv` | `qwer, oiui, zxcv` |

Every implementation must satisfy the same contract:

- `capacity` must be positive (`capacity > 0`); invalid capacities are rejected consistently.
- Each incoming word produces exactly one emitted window (so empty input produces no windows).
- Each window contains at most `capacity` words in arrival order (oldest first), preserving duplicate words.
- Previously emitted snapshots never change as later words arrive.
- Production processing can handle an indefinite input stream using $O(n)$ space for window state (where $n$ is `capacity`)—that is, constant space with respect to the number of input words—without retaining the entire input or output history.

In this imperative version of the sliding-word example, one loop reads words, updates a mutable queue, and prints the current window:

```scala
val words = scala.io.Source.stdin.getLines()
  .flatMap(_.split("\\s+")).filter(_.nonEmpty)
val capacity = 3
require(capacity > 0, "window capacity must be positive")
val window = scala.collection.mutable.Queue.empty[String]

for word <- words do
  if window.size == capacity then
    val _ = window.dequeue()
  window.enqueue(word)
  println(window.mkString(" "))
```

**Goal:** How can we test the sequence of windows without touching the console or retaining the whole input in production? The queue uses $O(n)$ space bounded by `capacity`, regardless of the number of words processed. The input reader holds one line at a time, so this is a bound on the window state, not on the size of an arbitrarily long line or word.

In the [object-oriented refactoring](#making-command-line-applications-testable), we'll satisfy the same specification and window-state bound while separating the update logic from the console. Chapter [](40-functional.md) gives a [functional implementation](#functional-sliding-window). Later we revisit the contract as a [Prolog relation](#relational-sliding-window) and compare it with queries, streams, events, and constraints in chapter [](75-otherparadigms.md).

:::{tip} NFR Scorecard
For the imperative sliding-window CLI:

- **Testability — Challenging.** Testing the integrated loop independently of console I/O requires a seam the example does not yet provide.
- **Reliability — Conditional.** Types distinguish words from counts, but the loop must still enforce capacity and update the queue in the right order.
- **Maintainability — Conditional.** The control flow is explicit; changes to window policy still touch code alongside I/O.
- **Constant-space scalability — Strong for window state.** A fixed capacity bounds the number of retained words, not their byte size or the size of a buffered line.
:::

## Practice

1. **Trace false carryover.** Compare `var`, type inference, and integer division (`/`) across Python, Java, and Scala 3.9.0 on a short running-average script. Identify one case where familiar syntax compiles or runs with a different meaning.
2. **Run a single-file CLI script.** Create a standalone `.scala` file with `//> using scala 3.9.0` and `@main` that reads words from standard input and prints the word-frequency histogram sorted by descending count. Run it with `scala run`.
3. **Check constant-space behavior.** Modify the imperative sliding-window script to take `capacity` as a command-line argument (rejecting nonpositive values) and test it on an input stream with empty lines, extra whitespace, and repeated words against the [shared sliding-window specification](#sliding-window-specification).
4. **Diagnose a testability bottleneck.** Explain why you cannot unit-test the tangled imperative sliding-window loop in isolation without redirecting `System.in` and `System.out`, and list the minimal seams you would need to introduce.

## Where we go next

The imperative paradigm is the foundational model of computation, directly reflecting the von Neumann machine architecture. Its core ideas—named mutable state, sequencing, branching, iteration, and procedural abstraction—appear in virtually every programming language and provide the baseline against which other paradigms are defined.

Working with built-in types, the Scala 3.9.0 LTS REPL, and single-file scripts offers a low-friction entry point into practical programming. As applications grow, nonfunctional requirements such as testability, constant-space complexity, and separation of logic from I/O motivate custom abstractions. In chapter [](30-objectoriented.md), we decouple the sliding-window logic from console I/O using object-oriented traits and dependency inversion.

## Further reading

- **Robert W. Sebesta, *Concepts of Programming Languages* (12th ed., Pearson).** Broad survey of imperative, procedural, and other language paradigms.
- **Donald E. Knuth, *The Art of Computer Programming* (Vols. 1–4, Addison-Wesley).** Deep treatment of algorithms and data structures from an imperative perspective.
- **[Scala 3 Book](https://docs.scala-lang.org/scala3/book/).** Authoritative reference for the Scala 3 language features used throughout this chapter.
- **[MUnit documentation](https://scalameta.org/munit/).** Reference for the primary Scala testing framework used in the course.
- **Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (Addison-Wesley, 1994).** The canonical catalog of patterns that arise as simple scripts evolve into larger designs.

# The Imperative Programming Paradigm

```{index}
single: imperative programming
```

In this chapter, we discuss the *imperative programming paradigm* with examples in Scala.
To differentiate this from the object-oriented paradigm in practice, we define imperative code to mean code that uses a language's mutable named state (variables) and control-flow constructs (conditionals, loops, procedural abstraction) along with its built-in types, including primitive types and built-in type abstractions for strings, collections, input/output, and other general-purpose building blocks.
By contrast, we define object-oriented code to mean code that includes definitions of domain models or other new application-specific abstractions, or uses object-oriented frameworks (as opposed to lower-level, general-purpose object-oriented libraries).

**Building on what you already know.** You may have learned to program in Python, Java, or another language. We'll start with familiar ideas—loops, assignment, and mutable state—and see how Scala expresses them. The Python and Java comparisons are optional; the running examples are in Scala. After using Scala in imperative and object-oriented styles, we'll keep the language fixed as we shift to functional programming. That way we can see which changes come from the paradigm rather than the syntax.

:::{note}
```{index}
single: scripting style
```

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

```{index}
single: von Neumann architecture
```

This paradigm is closely tied to and naturally supported by the von Neumann machine architecture, where a processor fetches instructions and data from a memory, operates on the data, and writes the results back into memory. Computation is accomplished by making small incremental changes in the global memory. For more details, see [von Neumann machines and their limits](https://unoapi.org/05-parallel/parallel.html#von-neumann-machines-and-their-limits).

### Named Mutable State

```{index}
single: mutable state
single: variable; mutable storage
single: assignment
see: mutable variable; mutable state
seealso: mutable state; side effect
```

In the imperative model, a *variable* is a name bound to a memory location whose contents can be updated. The values of all variables at a given point in time make up the program's *state*. An assignment changes that state by replacing the value stored at the location named by the variable.

### Control Flow

```{index}
single: control flow
single: control flow; sequential execution
single: control flow; branching
single: control flow; iteration
see: branching; control flow
see: iteration; control flow
see: sequential execution; control flow
```

Control flow determines when and in what order those updates occur. In *sequential execution*, statements run one after another in order, so a later statement can use the state left by an earlier one. A conditional introduces *branching*: it tests a condition to choose between alternative paths. A loop introduces *iteration*: it repeats a computation until its stopping condition is met, for example when there are no more input items.

### Procedural Abstraction

```{index}
single: procedural abstraction
```

Rather than repeat the same sequence of statements at each place that needs it, we can group them into a reusable procedure, function, or method. Each call supplies arguments, and the parameter-passing mechanism determines how those arguments are made available to the body.

```{index}
single: parameter passing
single: call by value
single: call by reference
single: call by name
```

With *call by value*, the actual argument is evaluated before the call and its value is copied into the formal parameter. With *call by reference*, the procedure receives the address of the caller's storage, so it can change what is stored there. With *call by name*, the actual argument expression behaves as if it were substituted into the body and is evaluated each time the parameter is used. Call by name is uncommon but historically important, notably in Algol 60.

### Other Elements

```{index}
single: scope
single: side effect
single: block
single: variable; lifetime
```

Blocks group statements and establish scopes that delimit where variable names are visible and how long local variables live. An operation can also have a *side effect*: it can change state in addition to, or instead of, returning a value. Input and output are imperative commands for this reason. Reading advances the input stream, and writing changes the output stream.

### Examples Across Languages

The table compares how C, Java, Scala, and Python express these elements. Look for the same operations across columns even where their syntax differs.

::::{list-table}
:header-rows: 1

* - Element
  - C
  - Java
  - Scala
  - Python
* - Named mutable state
  - ```c
    int x = 0;
    x = 5;
    ```
  - ```java
    int x = 0;
    x = 5;
    ```
  - ```scala
    var x = 0;
    x = 5
    ```
  - ```python
    x = 0;
    x = 5
    ```
* - Sequential execution
  - ```c
    x = 1;
    y = 2;
    ```
  - ```java
    x = 1;
    y = 2;
    ```
  - ```scala
    val a = 1;
    val b = 2
    ```
  - ```python
    a = 1;
    b = 2
    ```
* - Branching
  - ```c
    if (x > 0) {
      ...
    } else {
      ...
    }
    ```
  - ```java
    if (x > 0) {
      ...
    } else {
      ...
    }
    ```
  - ```scala
    if x > 0 then 
      ... 
    else
      ...
    ```
  - ```python
    if x > 0:
        ...
    else:
        ...
    ```
* - Switching
  - ```c
    switch (x) {
    case 1:
      ...; 
      break;
    default: 
      ...; 
    }
    ```
  - ```java
    switch (x) {
    case 1:
      ...; 
      break;
    default: 
      ...; 
    }
    ```
  - ```scala
    x match
      case 1 =>
        ...
      case _ =>
        ...
    ```
  - ```python
    match x:
      case 1: ...
      case _: ...
    ```
* - Iteration
  - ```c
    for (int i=0;
      i<n; i++) {
        ...
    }
    ```
  - ```java
    for (int i=0;
      i<n; i++) {
        ...
    }
    ```
  - ```scala
    for i <- 0 
      until n do
        ...
    ```
  - ```python
    for i in
      range(n):
        ...
    ```
* - Procedure / method
  - ```c
    int f(int x){
      return x+1; 
    }
    ```
  - ```java
    int f(int x){
      return x+1; 
    }
    ```
  - ```scala
    def f(x:Int) =
      x+1
    ```
  - ```python
    def f(x):
      return x+1
    ```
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
  - ```scala
    def f(
      x: => Int)
    ```
  - Not supported
* - Scope
  - ```c
    { int y = 0; }
    ```
  - ```java
    { int y = 0; }
    ```
  - Indentation-based block
  - Indentation-based block
* - Side effect
  - ```c
    x++
    ```
  - ```java
    x++
    ```
  - ```scala
    x += 1
    ```
  - ```python
    x += 1
    ```
::::

### Discussion

```{index}
single: computation; state transition
single: state machine
```

Imperative constructs form the foundation of nearly all mainstream programming languages, even those that emphasize other paradigms.
They provide a natural model of computation as a *state machine*: a program moves from one state to the next through explicit updates governed by control flow.

## Solving problems using built-in types and behaviors

In this section, we'll focus on solving problems using Scala's built-in types and behaviors.
As do other languages, Scala provides an extensive library of predefined types and (generic) type constructors along with a rich set of behaviors.

```{index}
single: tuple
```

As in a scripting language such as Python or Ruby, we can solve many problems in Scala without defining new types of our own. When we need to group values of possibly different types, a built-in tuple often suffices. For example, a pair of type `(String, Int)` can contain any combination of a string and an integer.

### Examples

```{index}
single: loop
```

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

```{index}
single: Scala; val and var
single: val
single: var
single: type inference
single: integer division
```

The algorithm transfers unchanged; the declarations don't. Scala infers the type of both `val` and `var`: `val` prevents reassignment and `var` allows it. Java's `var` asks for type inference; `final` separately prevents reassignment. Unlike ordinary Python assignment, Scala's inferred type is checked at compile time: `sum` starts as an `Int` and cannot later hold a string. Also note the explicit conversion before dividing: `/` on two `Int` values in Scala truncates, unlike Python's `/`.

```{index}
single: iterator
single: iterator; exhaustion
```

All three versions consume a one-pass iterator. If you tried to compute the count in a second pass over the same iterator, it would already be exhausted. We'll revisit this in [](40-functional.md).

```{index}
single: word-frequency histogram
single: Map (collection trait); mutable
```

For a *word-frequency histogram*, two counters no longer suffice: we need a separate count for each distinct word. A mutable map, like a Python dictionary or a Java map, lets us update one count at a time. The example reads standard input one line at a time. The `flatMap` call splits each line and feeds the resulting pieces into a single iterator for the counting loop:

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

The loop skips empty pieces and lowercases each word before looking it up. If the word is new, `getOrElse` supplies zero; otherwise, it supplies the count so far. The final loop prints the accumulated counts. Unlike the average-length example, this program retains one map entry per distinct normalized word.

In [](40-functional.md), we will explore how to define custom types and abstractions to model more complex domains and problems.
For now, these two loops give us examples to run: one works on input supplied in the code, and the other reads from the console. The sliding-window case study will likewise read from standard input, but it will keep only the most recent words rather than a count for every distinct word.

(subsecconstantspace)=
## The importance of constant-space complexity

```{index}
single: constant-space scalability
see: constant-space complexity; constant-space scalability
seealso: constant-space scalability; space complexity
```

Common application scenarios involve processing large volumes of input data or indefinite input streams, e.g., sensor data from an internet-of-things device.
To achieve the nonfunctional requirements of reliability/availability and scalability for such applications, it is critical to ensure that the application does not exceed a constant memory footprint during its execution.
*These considerations apply to any potentially long-running application, be it a command-line app, mobile app, or back-end service.*

### The role of EOF (end of file)

```{index}
single: end of file
single: standard input
see: EOF; end of file
```

`scala.io.Source.stdin.getLines()` reads standard input one line at a time, whether the input comes from a terminal, a file, or another program. At end of input (EOF), `hasNext` returns `false` and the loop stops. An empty line, by contrast, is still an item: the loop receives it as `""` and counts it. Try `printf 'hello\n\nworld\n' | scala run count.scala` with either example below; both count three lines.

### Using iterators to represent indefinite input

```{index}
single: iterator; incremental processing
single: iterator; unbounded input
single: unbounded input
single: space complexity
single: stream; incremental processing
```

In these scenarios, it is common to process an indefinite number of input items, one at a time, as long as more items are available from the input.
Concretely, whenever possible, this means reading and processing one input item at a time and then forgetting about it, rather than first storing the entire input in memory and then processing it in bulk.
This version of a program that echoes back and counts its input lines uses constant space with respect to the number of lines, assuming a bound on the size of each line. Save either example as `count.scala` and run it separately:

```scala
@main def countLines(): Unit =
  val lines = scala.io.Source.stdin.getLines()
  var count = 0L
  for line <- lines do
    count += 1
    println(line)
    if scala.sys.process.stdout.checkError() then sys.exit(1)
  println(s"$count lines counted")
```

```{index}
single: linear space complexity
```

In both examples, the output check stops processing if writing fails—for example, if the next program in a pipeline stops reading. The difference is when the input is consumed. This version calls `toList`, which reads and stores every line before printing anything. It uses linear space for bounded-length lines and never reaches the loop if the input never ends:

```scala
@main def countLines(): Unit =
  val lines = scala.io.Source.stdin.getLines()
  var count = 0L
  val listOfLines = lines.toList
  for line <- listOfLines do
    count += 1
    println(line)
    if scala.sys.process.stdout.checkError() then sys.exit(1)
  println(s"$count lines counted")
```

An iterator lets you process and discard each item. To keep memory bounded, the loop must also avoid accumulating an unbounded amount of state, as the histogram does when it encounters more distinct words.

### Monitoring a program's memory footprint over time

```{index}
single: memory footprint
single: heap profiling
single: JVM; memory profiling
single: VisualVM
```

To monitor a program's memory footprint over time, we would typically use a heap profiler.
For programs running in the Java Virtual Machine (JVM), we can use the standalone version of VisualVM.

For example, the following heap profile (upper right section of the screenshot) shows a flat sawtooth pattern, suggesting constant space complexity even as we are processing more and more input items.
By contrast, if the sawtooth pattern were sloping upward over time, space complexity would increase as we are processing our input, suggesting some function that grows in terms of the input size n.

```{image} images/heapprofile.png
```

When working in a command-line environment, we can also use an interactive process viewer, such as `htop`, to monitor a program's memory footprint over time.

## Making command-line applications testable again

Processing input one item at a time limits what the program needs to retain, but it does not tell us how to test what happens to each item. The sliding-window example brings both concerns together: the queue can stay bounded even though updating it and printing it happen in the same loop.

```{index}
single: testability; command-line application
single: command-line application; separation of concerns
single: command-line application; testing
```

Recognizing the importance of *testability* as a static nonfunctional requirement, we'd like to make our command-line applications testable.
While we could use other command-line tools to set up automatic testing of the end-to-end functionality of our applications, we would also like to unit-test the logical functionality of our applications in isolation from input/output code.

```{index}
single: tangling
single: separation of concerns; computation and I/O
```

A key barrier to achieving this goal is the tangling (interweaving) of logical functionality and input/output in our code, i.e., there is a lack of separation of these two concerns.
To see what changes when we switch paradigms, we'll start with an imperative *sliding-window* application and carry the same contract into the object-oriented and functional versions. Later chapters revisit the window in concurrent, relational, and other forms.

(sliding-window-specification)=
### Shared sliding-window specification

```{index}
single: sliding window
single: sliding window; shared specification
seealso: sliding window; constant-space scalability
```

Keeping the behavioral specification fixed gives us an *external oracle* against *requirement drift* (see [](15-ai.md)): we want to change the programming paradigm, not the problem being solved.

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

```{index}
single: sliding window; imperative implementation
single: queue; mutable sliding window
```

In this imperative version, one loop reads words, updates a mutable queue, and prints the current window. Trace the fourth word in the table: the queue is already full, so the loop removes `asdf` before appending `zxcv`. It prints only after both updates, so the output shows the new window in arrival order:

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

```{index}
single: sliding window; space complexity
```

**Goal:** How can we test the sequence of windows without touching the console or retaining the whole input in production? The queue uses $O(n)$ space bounded by `capacity`, regardless of the number of words processed. The input reader holds one line at a time, so this is a bound on the window state, not on the size of an arbitrarily long line or word.

In the [object-oriented refactoring](30-objectoriented.md#making-command-line-applications-testable), we'll satisfy the same specification and window-state bound while separating the update logic from the console. [](40-functional.md) gives a {ref}`functional implementation <functional-sliding-window>`. Later we revisit the contract as a {ref}`Prolog relation <relational-sliding-window>` and compare it with queries, streams, events, and constraints in [](75-otherparadigms.md).

:::{tip} NFR Scorecard
For the imperative sliding-window CLI:

- **Testability — Challenging.** Testing the integrated loop independently of console I/O requires a seam the example does not yet provide.
- **Reliability — Conditional.** Types distinguish words from counts, but the loop must still enforce capacity and update the queue in the right order.
- **Maintainability — Conditional.** The control flow is explicit; changes to window policy still touch code alongside I/O.
- **Constant-space scalability — Strong for window state.** A fixed capacity bounds the number of retained words, not their byte size or the size of a buffered line.
:::

## Quick reference for the exercises

The notes below summarize the minimal workflow for this chapter; full details live in [](85-software.md).

### Options for running Scala code

```{index}
single: REPL
single: Scala; command-line execution
```

Start `scala` to try a few expressions in the REPL (read-eval-print loop). For an example that reads standard input, save it in a `.scala` file with an `@main` entry point, then use `scala run filename.scala`. In an existing sbt project, use `sbt run` or `sbt test`. See {ref}`running and packaging Scala code <software-running-scala>` for more commands.

### Techniques for testing Scala code

```{index}
single: testing; unit
single: testing; end-to-end
single: MUnit
see: unit testing; testing
see: end-to-end testing; testing
```

To check a first example, use `assert` to state what you expect. In the course projects, use MUnit to give each check a name and run it with the rest of the suite. Once the window logic is separate from the console, test empty input, the first eviction, and repeated words directly. A separate end-to-end check can verify that a small sample sent to the CLI produces the expected text. See {ref}`testing and coverage <software-testing-scala>` for details.

### The role of command-line applications

Pass settings such as the window capacity as command-line arguments; feed the words through standard input. Write results to standard output so another program can read them through a pipe. See {ref}`command-line application tools <software-command-line-tools>` for argument parsing and terminal input editing.

### The role of logging

```{index}
single: logging
```

Send diagnostics and progress updates to standard error, not standard output. That way a downstream program sees only the data it expects. See {ref}`logging and progress <software-logging-progress>` for library options.

## Practice

1. **Trace false carryover.** Compare `var`, type inference, and integer division (`/`) across Python, Java, and Scala 3.9.0 on a short running-average script. Identify one case where familiar syntax compiles or runs with a different meaning.
2. **Run a single-file CLI script.** Create a standalone `.scala` file with `//> using scala 3.9.0` and `@main` that reads words from standard input and prints the word-frequency histogram sorted by descending count. Run it with `scala run`.
3. **Check constant-space behavior.** Modify the imperative sliding-window script to take `capacity` as a command-line argument (rejecting nonpositive values) and test it on an input stream with empty lines, extra whitespace, and repeated words against the {ref}`shared sliding-window specification <sliding-window-specification>`.
4. **Diagnose a testability bottleneck.** Explain why you cannot unit-test the tangled imperative sliding-window loop in isolation without redirecting `System.in` and `System.out`, and list the minimal seams you would need to introduce.

## Where we go next

The imperative paradigm is the foundational model of computation, directly reflecting the von Neumann machine architecture. Its core ideas—named mutable state, sequencing, branching, iteration, and procedural abstraction—appear in virtually every programming language and provide the baseline against which other paradigms are defined.

Working with built-in types, the Scala REPL, and single-file scripts offers a low-friction entry point into practical programming. As applications grow, nonfunctional requirements such as testability, constant-space complexity, and separation of logic from I/O motivate custom abstractions. In the [object-oriented chapter](30-objectoriented.md), we decouple the sliding-window logic from console I/O using object-oriented traits and dependency inversion.

## Further reading

- **Robert W. Sebesta, *Concepts of Programming Languages* (12th ed., Pearson).** Broad survey of imperative, procedural, and other language paradigms.
- **Donald E. Knuth, *The Art of Computer Programming* (Vols. 1–4, Addison-Wesley).** Deep treatment of algorithms and data structures from an imperative perspective.
- **[Scala 3 Book](https://docs.scala-lang.org/scala3/book/).** Authoritative reference for the Scala 3 language features used throughout this chapter.
- **[MUnit documentation](https://scalameta.org/munit/).** Reference for the primary Scala testing framework used in the course.
- **Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (Addison-Wesley, 1994).** The canonical catalog of patterns that arise as simple scripts evolve into larger designs.

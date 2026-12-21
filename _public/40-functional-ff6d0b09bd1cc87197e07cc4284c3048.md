# The Functional Programming Paradigm

In this chapter, we study the functional programming paradigm, with examples and projects mostly in Scala.

:::{note} NFR Design Forces
- **Testability:** Which behavior can we test as a pure transformation without running the I/O shell?
- **Reliability:** Which invalid states can an ADT exclude, and which rules still need behavioral tests?
- **Maintainability:** Can we change a transformation without rewriting input and output?
- **Constant-space scalability:** Does the pipeline consume incrementally, and what is the difference between allocating and retaining a snapshot?
:::

## Core Elements

```{index}
single: ! functional programming
see: FP; functional programming
seealso: functional programming; immutability
```

The functional paradigm is characterized by **computation as the evaluation of functions**.
Functions are *first-class citizens*, programs are expressed declaratively, and emphasis
is placed on immutability and avoidance of side effects.

### Expression-Oriented Computation

```{index}
single: ! expression-oriented programming
```

Functional programs are built from expressions that yield values. In a purely functional language, there is no separate category of statements: even a conditional is an expression whose selected branch supplies its value. That value can in turn be used in a larger expression.

### Immutability

```{index}
single: ! immutability
single: ! referential transparency
```

With immutable bindings, a variable is bound once and cannot be reassigned. A computation that needs an updated value produces a new one instead. Immutability supports *referential transparency*: an expression can be replaced with its value without changing the meaning of the program.

### First-Class and Higher-Order Functions

```{index}
single: ! first-class function
single: ! higher-order function
single: ! closure
seealso: higher-order function; first-class function
```

As *first-class values*, functions can be passed as arguments, returned as results, and stored in data structures. A function that takes another function as a parameter or returns one is *higher-order*. For example, we can pass a lambda directly to `map` to specify what to do with each element. A function created this way can capture bindings from its lexical environment; the function together with its captured environment is a *closure*.

### Recursion

```{index}
single: ! recursion
seealso: recursion; corecursion
```

Recursion is the primary mechanism for repetition in purely functional programming. In place of a loop that updates variables, a recursive definition passes the values for the next step as arguments. When processing a recursive data structure, we can use pattern matching to distinguish the base case from cases that require further calls.

### Pattern Matching

```{index}
single: ! pattern matching
seealso: pattern matching; algebraic data type
```

Pattern matching is a central feature of functional programming languages.
It provides a concise, declarative way to inspect the *shape* of a value and simultaneously *bind* its components to names:

```scala
val result: Option[Int] = Some(42)

result match
  case Some(n) => println(s"got $n")
  case None    => println("nothing")
```

Unlike a sequence of `if`-`else` checks, pattern matching is:

- **Exhaustiveness-checked**: the compiler warns if you miss a case (for sealed types).
- **Structurally expressive**: you match and destructure in one step.
- **Composable**: patterns can be nested.

:::{note}
**Partial functions and `collect`**

A *{index}`partial function<! partial function>`* of type `PartialFunction[A, B]` is a function that is only defined for *some* inputs of type `A`.
In Scala, a `match` expression with fewer cases than possible inputs is, in effect, a partial function.

The `collect` method on collections applies a partial function and keeps only the results where it is defined:

```scala
val mixed: List[Any] = List(1, "hello", 2, "world", 3)

val ints: List[Int] = mixed.collect:
  case n: Int => n
// List(1, 2, 3)

val doubled: List[Int] = mixed.collect:
  case n: Int if n > 1 => n * 2
// List(4, 6)
```

`collect` is equivalent to `filter` followed by `map`, but expressed as a single partial-function pattern.
Using partial functions with `collect`, `orElse`, and `andThen` gives a powerful compositional algebra for data transformation.
:::

### Lazy Evaluation

```{index}
single: ! lazy evaluation
seealso: lazy evaluation; LazyList
```

Lazy evaluation delays evaluating an expression until its value is needed; this is the default in Haskell. Laziness can improve modularity by letting a producer describe a sequence independently of how much of it a consumer needs. It can also improve performance by avoiding work for values the consumer never requests.

### Other Elements

```{index}
single: type inference
single: ! pure function
```

*Type inference* lets languages such as Haskell and Scala deduce many function and variable types automatically, so programmers need not annotate every binding. *Purity* concerns what a computation does, not how its type is written: pure computations avoid side effects. Languages can model I/O and state explicitly through mechanisms such as monads or uniqueness types.

### Examples Across Languages

```{raw:typst}
#{
  // Fit the five-column comparison without shrinking code elsewhere.
  set text(size: 8pt)
  [
```

```{list-table}
:header-rows: 1

* - Element
  - Java
  - Scala
  - Haskell
  - Scheme
* - First-class function
  - ```java
    IntUnaryOperator
      f = x -> x + 1;
    ```
  - ```scala
    val f = (x: Int) =>
      x + 1
    ```
  - `f x = x+1`
  - ```scheme
    (define f
      (lambda (x) (+ x 1)))
    ```
* - Higher-order function
  - ```java
    list.stream()
      .map(x -> x + 1);
    ```
  - ```scala
    List(1, 2, 3)
      .map(_ + 1)
    ```
  - `map (+1) [1,2,3]`
  - ```scheme
    (map (lambda (x)
           (+ x 1))
         '(1 2 3))
    ```
* - Immutability
  - `final var y = 5;`
  - `val y = 5`
  - `let y = 5 in ...`
  - `(define y 5)` (immutable by convention)
* - Recursion
  - ```java
    int fact(int n) {
      if (n == 0)
        return 1;
      return n *
        fact(n - 1);
    }
    ```
  - ```scala
    def fact(n: Int):
        Int =
      if n == 0 then 1
      else n * fact(n - 1)
    ```
  - ```haskell
    fact 0 = 1
    fact n = n *
      fact (n - 1)
    ```
  - ```scheme
    (define (fact n)
      (if (= n 0) 1
          (* n
             (fact (- n 1)))))
    ```
* - Pattern matching
  - Not built-in
  - ```scala
    x match
      case 0 => 1
      case n =>
        n * fact(n - 1)
    ```
  - Same equations as in the recursion row
  - Not built-in (simulate with cond)
* - Lazy evaluation
  - Streams (`Stream.of(1,2,3)`)
  - `LazyList.from(1)`
  - Default in Haskell
  - Not default; can simulate with thunks
* - Closure
  - ```java
    IntUnaryOperator
      f = x -> x + y;
    ```
  - ```scala
    val f = (x: Int) =>
      x + y
    ```
  - `f = \x -> x + y`
  - ```scheme
    (define f
      (lambda (x) (+ x y)))
    ```
```

```{raw:typst}
  ]
}
```

### Discussion

Functional programming emphasizes *declarative expression of computation*
rather than step-by-step instructions.
It enables equational reasoning, parallelization, and safer abstractions by
reducing reliance on mutable state.

Modern multiparadigm languages (Scala, Python, Java 8+) integrate functional
features, while classic functional languages like Scheme, Haskell, and ML
highlight the paradigm in its purest form.

## Solving problems using built-in types and behaviors

In this section, we'll first return to the scripting style for a bit but with a functional touch, which encourages the use of immutable references and data structures.
Arguably, this makes it easier to understand program behavior, especially in the presence of concurrency, defined as more than one activity (task, thread, or process) going on at the same time.

As do other languages, Scala provides an extensive library of predefined types and (generic) type constructors along with a rich set of behaviors.
Many of these, especially collection types and certain utility types, are *algebraic data types*, discussed below in more detail.

A [`Seq`](https://www.scala-lang.org/api/current/scala/collection/Seq.html) represents elements in order; [`List`](https://www.scala-lang.org/api/current/scala/collection/immutable/List.html) is an immutable linked implementation. Unlike a sequence, a tuple has a fixed number of positions whose types may differ. The [`lists.sc` exploration](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/lists.sc) shows how to work with lists.

```{index}
single: Map (collection trait)
single: ! Option
single: ! Either
```

A [`Map`](https://www.scala-lang.org/api/current/scala/collection/Map.html) associates keys with values. A lookup connects collections to another family of types: `Map.get` returns an `Option` because the key may be absent. The choice of outcome type depends on what information we need to retain:

- `Option[A]` represents presence or absence; `Either[E, A]` can carry a reason for failure as well as a successful result.

  :::{note}
  **Option\[A\]: the canonical way to represent an optional value**

  `Option[A]` is one of the most important and pervasive types in Scala.
  Equivalent to a list that contains at most a single value, `Option` represents a value that may or may not be present: `Some(value)` when it exists, `None` when it doesn't.
  Use `Option` to eliminate `null` references and make the possible absence of a value *explicit in the type*.

  Common uses:

  - Return type of `find`, `get`, `headOption`, `lift`, etc.
  - Wrapping potentially-absent configuration values or results of lookups.

  Key operations: `map`, `flatMap`, `getOrElse`, `orElse`, `fold`, `filter`, `foreach`, `isDefined`, `isEmpty`.

  ```scala
  val scores: Map[String, Int] = Map("Alice" -> 95, "Bob" -> 82)

  scores.get("Alice")          // Some(95)
  scores.get("Carol")          // None
  scores.get("Alice").map(_ * 2)        // Some(190)
  scores.get("Carol").getOrElse(0)      // 0
  scores.get("Carol").orElse(Some(-1))  // Some(-1)
  ```

  `Option` is the simplest example of a *reified optional computation* and serves as an introduction to the wider family of effect types (`Try`, `Either`, `Future`).
  :::

  The [`option.sc` exploration](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/option.sc) illustrates optional results, while the [`either.sc` exploration](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/either.sc) illustrates results with two alternatives. Scala's [`Either` is right-biased](http://robsscala.blogspot.com/2012/06/fixing-scalaeither-unbiased-vs-biased.html): `map` and `flatMap` operate on `Right` values and leave `Left` values alone.

- [`Try[A]`](https://www.scala-lang.org/api/current/scala/util/Try.html) {index}`represents<! Try>` either a successful result or a nonfatal exception. The [`try.sc` exploration](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/try.sc) shows how to work with both outcomes.

By using Scala like a scripting language (such as Python or Ruby), one can solve many problems without even defining custom algebraic data types, except perhaps the occasional tuple, a lightweight aggregation of heterogeneous types based on the Cartesian product.
The operation you choose depends on the result you need. Use `map` to transform elements and `flatMap` when each transformation produces results that should be combined into one sequence. Use `take` and `drop` to keep or skip a prefix, `filter` to select matching elements, and `find` to retrieve the first match if there is one. A guard in a `for` comprehension uses `withFilter`; `collect` selects and transforms elements in one step.

For aggregation, `sum` adds elements, while `foldLeft` and `foldRight` let you choose how to combine them. When you need the intermediate accumulator values as well as the final result, use `scanLeft`. To combine two inputs position by position, use `zip`; to partition elements by a key, use `groupBy`. A `for` comprehension gives us another way to write a pipeline that sequences transformations and selections.

**`for` comprehensions and `flatMap`**

```{index}
single: ! for comprehension
single: for comprehension; desugaring
single: syntactic sugar
seealso: for comprehension; flatMap
```

A `for` comprehension is syntactic sugar that desugars into calls to `flatMap`, `map`, `withFilter`, and `foreach`. The translation is:

```scala
// for comprehension:
for
  x <- xs
  y <- f(x)
  if p(y)
yield g(x, y)

// desugars to:
xs.flatMap(x => f(x).withFilter(y => p(y)).map(y => g(x, y)))
```

This means `for` comprehensions work with *any* type that provides `flatMap`/`map` — not just collections, but also `Option`, `Try`, `Future`, and custom effect types. The `yield` keyword corresponds to `map`; omitting it corresponds to `foreach`.

### Examples

Recall the average-length example from [](20-imperative.md). We keep the language and the nonempty input the same; what changes is how we express the accumulation.

```scala
val incoming = Iterator("hello", "world", "what", "up")
var sum = 0
var count = 0

for s <- incoming do
  sum += s.length
  count += 1

val result = sum.toDouble / count // 4.0
```

```{index}
single: tuple
```

Let's now explore the functional equivalent using an immutable *tuple* to hold the state instead of mutable variables.
This function takes the old state `(sum, count)` and the next string, and returns the values for sum and count after processing the next string:

```scala
def step(old: (Int, Int), next: String) = old match
  case (sum, count) =>
    (sum + next.length, count + 1)
```

For the specific example above, the equivalent of the iterative example would be to successively apply the `step` function to each string in the iterator, starting with the initial state `(0, 0)`:

```scala
val step0 = (0, 0)
val step1 = step(step0, "hello")  // (5, 1)
val step2 = step(step1, "world")  // (10, 2)
val step3 = step(step2, "what")   // (14, 3)
val step4 = step(step3, "up")     // (16, 4)
```

```{index}
single: ! fold
seealso: fold; scanLeft
```

The four calls above are specific to this input. For an arbitrary nonempty input, a *fold* applies `step` for us. Each alternative below starts with a fresh `incoming` iterator:

```scala
val (sum, count) = incoming.foldLeft((0, 0))(step)
val result = sum.toDouble / count
```

Without a separate definition of `step`, we can also use a *pattern-matching lambda* directly in the `foldLeft` call:

```scala
val (sum, count) = incoming.foldLeft((0, 0)):
  case ((sum, count), next) =>
    (sum + next.length, count + 1)
```

```{index}
single: iterator; single-pass consumption
```

As noted previously, you cannot "un-fuse" this loop equivalent, i.e., compute sum and count separately, because the iterator is stateful and you can iterate through it only once.
On the other hand, if `incoming` is a finite, reusable collection, you can use `map` and `sum`, a specialized fold, for a terser equivalent:

```scala
val sum = incoming.map(s => s.length).sum
val count = incoming.size
val result = sum.toDouble / count
```

```{index}
single: collection; strict evaluation
```

On a strict collection, `map` builds an intermediate collection before `sum` traverses it. The fold avoids that intermediate collection.

It is also common to have unbounded loops until a condition is met, e.g., reading lines from standard input until end-of-file (EOF):

```scala
val lines = scala.io.Source.stdin.getLines()
while lines.hasNext do
  println(lines.next())
```

```{index}
single: foreach
single: side effect
```

We can give the iteration to `foreach` instead. The iterator is still stateful and printing is still a side effect; the change is that the library handles the iteration:

```scala
scala.io.Source.stdin.getLines().foreach(line => println(line))
```

### Other important operations on collections and iterators

- When the body of the iteration produces a *side effect* such as output, we can use `foreach` instead of `continually`.
- If we want to compute a *result value*, we can use `foldLeft` instead of `foreach`.
- If we want to compute a *sequence of result values*, we can use `scanLeft` (see the [`scanLeft` examples in the Scala iterators repository](https://github.com/lucproglangcourse/iterators-scala)).
- If we want to transform a *collection of result values* by independently applying the same function to each item while preserving the collection's skeletal structure, we can use `map`.
- If we want to do the same as `map` but without introducing an additional level of structural nesting even though the item transformation function does so, we can use `flatMap`, which flattens the inner structure into the outer; an example is the splitting of lines to words seen in the section on console applications. `flatMap` is equivalent to `map` followed by `flatten`.

```{index}
single: map (higher-order function)
single: ! flatMap
seealso: flatMap; monad
```

The following example illustrates the difference between `map` and `flatMap` from an imperative perspective:

```scala
// map - the result is a nested collection

scala> Seq("hello world what up", "hola mundo", "hallo welt")
res0: Seq[String] = List(hello world what up, hola mundo, hallo welt)

scala> res0.map(s => s.split("\\s+"))
val res1: Seq[Array[String]] =
  List(Array(hello, world, what, up), Array(hola, mundo), Array(hallo, welt))

scala> val resultNested =
     |   scala.collection.mutable.ArrayBuffer.empty[Array[String]]
resultNested: scala.collection.mutable.ArrayBuffer[Array[String]] =
  ArrayBuffer()

scala> res0.foreach: line =>
     |   val words = line.split("\\s+")
     |   resultNested += words

scala> resultNested
res2: scala.collection.mutable.ArrayBuffer[Array[String]] =
  ArrayBuffer(
    Array(hello, world, what, up),
    Array(hola, mundo),
    Array(hallo, welt)
  )

// flatMap - the result is a flat collection - this requires nested loops!

scala> res0.flatMap(s => s.split("\\s+"))
val res3: Seq[String] =
  List(hello, world, what, up, hola, mundo, hallo, welt)

scala> val resultFlat = scala.collection.mutable.ArrayBuffer.empty[String]
resultFlat: scala.collection.mutable.ArrayBuffer[String] = ArrayBuffer()

scala> res0.foreach: line =>
     |   val words = line.split("\\s+")
     |   words.foreach: word =>
     |     resultFlat += word

scala> resultFlat
res4: scala.collection.mutable.ArrayBuffer[String] =
  ArrayBuffer(hello, world, what, up, hola, mundo, hallo, welt)
```

Note also that all of these are methods but look like control structures because of Scala's syntax, which allows you to omit the dot in certain cases of method selection and to use curly braces instead of round parentheses to delimit your argument list.

### Collection methods with a meaningful product type

```{index}
single: case class
single: product type
```

Using a *product type* (case class) as the element type makes collection method examples more realistic and pedagogically compelling.
Consider a `Person` domain model:

```scala
case class Person(name: String, age: Int, city: String)

val people = List(
  Person("Alice", 30, "Chicago"),
  Person("Bob",   25, "Chicago"),
  Person("Carol", 35, "New York"),
  Person("Dave",  28, "Chicago"),
  Person("Eve",   22, "New York"),
)
```

```{index}
single: collection; projection
```

**Projection** — extract a single field (analogous to SQL `SELECT`):

```scala
val names: List[String] = people.map(_.name)
// List(Alice, Bob, Carol, Dave, Eve)
```

```{index}
single: collection; filtering
```

**Selection / filtering** — keep only records matching a predicate (analogous to SQL `WHERE`):

```scala
val chicagoans: List[Person] = people.filter(_.city == "Chicago")
// List(Person(Alice,30,Chicago), Person(Bob,25,Chicago), Person(Dave,28,Chicago))
```

```{index}
single: collection; aggregation
```

**Aggregation** — compute a summary value over a collection (analogous to SQL aggregate functions):

```scala
val totalAge: Int      = people.map(_.age).sum             // 140
val averageAge: Double = totalAge.toDouble / people.size   // 28.0
val oldest: Person     = people.maxBy(_.age) // Person(Carol,35,New York)
```

```{index}
single: collection; grouping
```

**Grouping** — partition records by a key (analogous to SQL `GROUP BY`):

```scala
val byCity: Map[String, List[Person]] = people.groupBy(_.city)
// Map(Chicago -> List(Alice, Bob, Dave), New York -> List(Carol, Eve))

val avgAgeByCity: Map[String, Double] =
  byCity.map: (city, ps) =>
    city -> ps.map(_.age).sum.toDouble / ps.size
// Map(Chicago -> 27.67, New York -> 28.5)
```

These operations compose cleanly: `filter` followed by `map` is *selection then projection*; `groupBy` followed by `map` is *grouping then aggregation*—familiar ideas from relational databases, expressed as functional pipeline steps.
Note also the connection to the [scalaworkshop tutorial](https://scalaworkshop.cs.luc.edu/) for further exercises.

### `foldLeft` vs. `scanLeft`: accumulating vs. recording each step

```{index}
single: ! foldLeft
single: ! scanLeft
single: fold; intermediate results
```

Both `foldLeft` and `scanLeft` traverse a collection from left to right, combining each element with an accumulator.
The key difference is:

- `foldLeft` returns only the *final* accumulated value.
- `scanLeft` returns a collection of *all intermediate* accumulated values, including the initial one.

```scala
val nums = List(1, 2, 3, 4, 5)

// foldLeft: total sum — returns a single Int
val total: Int = nums.foldLeft(0)(_ + _)
// 15

// scanLeft: running totals (one more element than the input)
val running: List[Int] = nums.scanLeft(0)(_ + _)
// List(0, 1, 3, 6, 10, 15)
```

The imperative equivalent of `scanLeft` is a loop that *records* the accumulator at each step:

```scala
val running = scala.collection.mutable.ArrayBuffer(0)
var acc = 0
for n <- nums do
  acc += n
  running += acc
// ArrayBuffer(0, 1, 3, 6, 10, 15)
```

`scanLeft` is useful whenever you need a *history* of accumulated values, such as computing a running balance, cumulative word counts, or prefix sums for range queries.

(functional-sliding-window)=
### Case study: the sliding window in a functional style

```{index}
single: sliding window; functional implementation
```

Let us now complete our three-paradigm progression by revisiting the {ref}`shared sliding-window specification <sliding-window-specification>` from [](20-imperative.md) and its [object-oriented refactoring](30-objectoriented.md#making-command-line-applications-testable) from [](30-objectoriented.md). Keeping the exact same behavioral contract as an external oracle ensures that we are comparing paradigms rather than quietly changing the problem (*requirement drift* from [](15-ai.md)).

#### Represent the window as an immutable value and define a pure transition

```{index}
single: functional programming; immutable state transition
single: Vector; immutable window representation
```

Instead of mutating a `Queue` in place, we represent the window as an immutable `Vector[String]` and define a pure state-transition function that computes the next window from the previous window and the incoming word:

```scala
/** Advances the window by one word, keeping at most capacity words. */
def nextWindow(capacity: Int)(
  window: Vector[String],
  word: String
): Vector[String] =
  require(capacity > 0, "window capacity must be positive")
  (window :+ word).takeRight(capacity)
```

```{index}
single: sliding window; snapshot independence
```

Because `Vector` is immutable, every returned window is automatically a stable snapshot: subsequent transitions cannot alter an earlier window.

#### Why `foldLeft` is not enough

A natural first attempt is to fold `nextWindow` across the input words starting from an empty window:

```scala
val sample = List("asdf", "qwer", "oiui", "zxcv")
val finalWindow = sample.foldLeft(Vector.empty[String])(nextWindow(3))
// Vector("qwer", "oiui", "zxcv")
```

This compiles and computes the right *final* state, yet it **fails our specification**. The contract requires one emitted window for every incoming word, not just the last window at the end of the stream. Accepting `foldLeft` here would be a textbook case of requirement drift.

#### Produce intermediate windows with `scanLeft`

Because we need every intermediate state, we replace `foldLeft` with `scanLeft`:

```scala
val withSeed = sample.scanLeft(Vector.empty[String])(nextWindow(3))
// List(
//   Vector(),
//   Vector("asdf"),
//   Vector("asdf", "qwer"),
//   Vector("asdf", "qwer", "oiui"),
//   Vector("qwer", "oiui", "zxcv")
// )
```

Notice one subtle detail: `scanLeft` always emits its initial accumulator (`Vector()`) before processing any input word. On an empty input, `scanLeft` would still emit `List(Vector())`, violating our requirement that each incoming word yields exactly one output. Dropping that single seed element restores exact compliance:

```scala
val windows = sample.scanLeft(Vector.empty[String])(nextWindow(3)).drop(1)
```

#### Stream incrementally with `Iterator`

Running `scanLeft` on a strict `List` materializes a new `List` containing *all* windows at once. For an unbounded stream of $m$ words, that would consume $O(m \cdot n)$ space (where $n$ is `capacity`) and violate our scalability requirement.

```{index}
single: iterator; incremental processing
single: stream; pull-based
single: unbounded input
seealso: iterator; lazy evaluation
```

Switching the input and output type to `Iterator` keeps the exact same declarative pipeline while evaluating lazily—producing one window on demand as each word is consumed:

```scala
/** Lazily maps words to sliding windows of at most capacity words. */
def slidingWindows(
  capacity: Int,
  words: Iterator[String]
): Iterator[Vector[String]] =
  require(capacity > 0, "window capacity must be positive")
  words
    .scanLeft(Vector.empty[String])(nextWindow(capacity))
    .drop(1) // Omit the initial empty seed so empty input yields no windows.
```

Because `Iterator.scanLeft` and `Iterator.drop(1)` are lazy with respect to `words`, no input word is read until the caller pulls from the returned iterator.

#### Push console I/O to the boundary and simplify testing

```{index}
single: command-line application; separation of concerns
single: separation of concerns; computation and I/O
```

Console I/O now sits cleanly at the outer edge of the program:

```scala
val words = scala.io.Source.stdin.getLines()
  .flatMap(_.split("\\s+")).filter(_.nonEmpty)

slidingWindows(3, words).foreach(window => println(window.mkString(" ")))
```

```{index}
single: testability; pure function
```

Testing no longer needs an `OutputObserver` trait or a mutable recording buffer. We simply pass a finite iterator in and compare the resulting values:

```scala
val observed = slidingWindows(3, Iterator("asdf", "qwer", "oiui", "zxcv")).toVector
assert(observed == Vector(
  Vector("asdf"),
  Vector("asdf", "qwer"),
  Vector("asdf", "qwer", "oiui"),
  Vector("qwer", "oiui", "zxcv")
))
```

#### Immutability and scalability

```{index}
single: constant-space scalability
single: sharing; structural
single: sliding window; space complexity
single: space complexity; live state
single: space complexity; retained history
```

Producing a new immutable `Vector` on every word can sound incompatible with constant-space streaming, so it is worth separating several distinct concepts:

- **Creating** a new value does not by itself force the program to **retain** previous values.
- Persistent immutable collections like `Vector` use **structural sharing** so derived values reuse untouched internal nodes.
- **Materializing** an entire history (as `List.scanLeft` or `.toVector` in a test does) retains every emitted window in memory.
- **Consuming** an `Iterator` incrementally (as `foreach(println)` does) drops references to older windows immediately so the garbage collector can reclaim them.

| Implementation | Retained window state | Retains output history? |
|---|---|---|
| Imperative queue | $O(n)$ | No |
| OO queue with console observer | $O(n)$ | No |
| OO queue with recording observer | $O(n)$, plus recorded snapshots | Yes |
| Functional scan over a strict collection | $O(n)$, plus accumulated results | Yes |
| Functional scan over an iterator | $O(n)$, assuming incremental consumption | No |

Here $n$ is the window capacity. For any fixed capacity, retained window state is $O(1)$ with respect to the number of input words—provided the consumer processes the iterator incrementally rather than materializing it.

Retained space is still distinct from *allocation rate* and *CPU cost*. Even with bounded live memory, constructing a new `Vector` per word allocates more short-lived objects than mutating a ring buffer in place. Functional composition improves modularity, snapshot safety, and testability, while an in-place mutable structure can still win on raw allocation overhead in tight inner loops.

#### Comparing the three designs

| Dimension | Imperative | Object-oriented | Functional |
|---|---|---|---|
| State | Explicit mutable variables | Encapsulated mutable state | Immutable values |
| Progression | Loop | Method invocation | State transition |
| Output | Direct side effect | Injected observer | Produced values |
| Testing | Console or integration test | Recording observer | Input/output comparison |
| Separation of concerns | Limited | Explicit abstractions | Function composition |
| Primary abstraction | Command | Object | Function |

> Functional programming does not eliminate state. It changes how we represent, transform, and reason about state.

Representing computation as explicit transitions over immutable values is also the bridge to our next chapters: we will formalize state transitions directly in operational semantics ([](50-representationinterpretation.md)) and rely on immutable values to avoid shared-state hazards in concurrent programs ([](60-concurrency.md)).

### Reification: making concepts first-class values

:::{note}
**Definition (Reification)**

*{index}`Reification<! reification>`* is the process of making an abstract concept *concrete* and *explicit* by representing it as a first-class value in the programming language.
Something is *reified* when it can be stored in a variable, passed to a function, returned from a function, and manipulated like any other value.
:::

```{index}
single: error handling; explicit failure representation
```

Reification is a powerful idea that appears throughout programming language design. One of the clearest examples is the treatment of *failure* and *exceptions*:

- In imperative Java, an exception is *thrown* and *caught* via control flow (`throw` / `try`-`catch`). The exception is not a value—it cannot be stored in a variable or passed around as data.
- In functional Scala, the `Try[A]` type *reifies* the possibility of failure as a first-class value: a computation that either succeeds with a value of type `A` (`Success(value)`) or fails with a `Throwable` (`Failure(exception)`).

```scala
// Without reification: control-flow-based
val result: Int =
  try Integer.parseInt(input)
  catch case _: NumberFormatException => 0

// With reification: failure as a value
import scala.util.{ Try, Success, Failure }
val result: Try[Int] = Try(Integer.parseInt(input))
result match
  case Success(n)  => println(s"parsed: $n")
  case Failure(ex) => println(s"error: ${ex.getMessage}")
```

Because `Try[A]` is a value, we can:

- Store it in a collection, return it from a method, or pass it to a higher-order function.
- Chain computations with `map`, `flatMap`, `recover`, and `orElse` (see "Dealing with successive failures" below).
- Reason about it equationally, just like any other data.

The same principle applies to other *effect types*:

- `Option[A]` reifies the possibility that a value may be absent.
- `Either[E, A]` reifies the choice between two outcomes (often an error and a success).
- `Future[A]` reifies the possibility that a computation will complete asynchronously.

Reification is a recurring theme as programming languages gain expressive power: things that were formerly implicit (side effects, partiality, asynchrony) become explicit values that can be composed and reasoned about.

### Dealing with successive failures

```{index}
single: failure; successive
single: error handling; composition
```

Suppose we have two strings for a numeric setting. Use the primary value if it parses, try the backup only if parsing the primary fails, and use `10` if neither parses. We can express that policy with nested exception handlers:

```scala
val primary = "unset"
val backup = "15"

val limit =
  try primary.toInt
  catch
    case _: NumberFormatException =>
      try backup.toInt
      catch
        case _: NumberFormatException => 10
```

Or we can make each parsing attempt a value and compose the attempts with `orElse`. The second `Try` is evaluated only if the first fails:

```scala
import scala.util.Try

val limit = Try(primary.toInt).orElse(Try(backup.toInt)).getOrElse(10)
```

Both versions produce `15`. Here we keep each `Try` narrowly scoped to parsing: it captures nonfatal exceptions more generally, not just `NumberFormatException`. If we only care whether the string is a valid integer, `primary.toIntOption.orElse(backup.toIntOption).getOrElse(10)` states that policy without exceptions in the example.

The more familiar one becomes with the various predefined building blocks, the more quickly and productively one can put together at least an initial solution to a problem.
Earlier versions of the [process tree](https://github.com/lucproglangcourse/processtree-scala) example illustrates this style, while later versions reflect greater emphasis on code quality, especially testability and avoidance of code duplication.

### Using `for` comprehensions with stateful steps

```{index}
single: for comprehension; stateful computation
```

`for` comprehensions are syntactic sugar over `flatMap` / `map` / `foreach`, making sequences of transformations readable.
They also work nicely when you want to embed *stateful side-effects* (like logging) inside an otherwise functional pipeline.

For example, suppose we want to attempt two ways to obtain a configuration value, logging each attempt, and only fail if both options are exhausted:

```scala
val result: Option[String] =
  for
    _      <- Some(logger.debug("trying primary source"))
    value  <- primarySource.get("key")
    _      <- Some(logger.debug(s"found value: $value"))
  yield value
```

The `_  <- Some(...)` idiom embeds a side-effect (here, logging) as a step inside the `for` comprehension: wrapping the effectful call in `Some(...)` gives it the correct type for the generator, while binding to `_` discards the unit result.

```{index}
single: for comprehension; failure propagation
```

Similarly, `for` comprehensions over `Try` allow you to sequence fallible steps cleanly:

```scala
import scala.util.Try

val result: Try[Int] =
  for
    raw    <- Try(System.getenv("PORT"))
    parsed <- Try(raw.toInt)
  yield parsed
```

### Challenges

Try expressing `length`, `sum`, `reverse`, `filter`, `find`, and `map` using `foldLeft` or `foldRight`. For each operation, compare the argument and result types (the domains and codomains): what should the accumulator hold, and what value should it have before any elements are processed? First ask whether the operation can be expressed as a fold, then consider whether the resulting implementation is efficient.

Now try the reverse direction. Can `map` express `foldLeft` or `foldRight`? Can it express `reverse` or `filter`? Compare the shape of the input and output that `map` allows with what each operation must produce. What does the comparison tell you about which operation is more general: `map` or `fold`?

### Fibonacci and Sieve of Eratosthenes as functional examples

These two classic algorithms illustrate the progression from imperative to functional style and the power of lazy, corecursive streams.

**Fibonacci numbers**

```{index}
single: Fibonacci sequence
```

The imperative version uses a simple loop with mutable state:

```scala
def fibImperative(k: Int): BigInt =
  var (m, n) = (BigInt(0), BigInt(1))
  for _ <- 0 until k do
    val tmp = m
    m = n
    n = tmp + n
  m
```

A naive recursive version is elegant but exponential in time:

```scala
def fibNaive(k: Int): BigInt =
  if k <= 0 then 0
  else if k == 1 then 1
  else fibNaive(k - 1) + fibNaive(k - 2)
```

A tail-recursive (accumulator) version is efficient but does not memoize:

```scala
@scala.annotation.tailrec
def fib(k: Int, i: Int = 0, m: BigInt = 0, n: BigInt = 1): BigInt =
  if i >= k then m else fib(k, i + 1, n, m + n)
```

```{index}
single: LazyList
single: recursion scheme; anamorphism
```

As a corecursive `LazyList` (the stream approach), the sequence defines itself in terms of its own tail—this generates *all* Fibonacci numbers on demand:

```scala
def fibFrom(a: BigInt, b: BigInt): LazyList[BigInt] = a #:: fibFrom(b, a + b)
val fibs: LazyList[BigInt] = fibFrom(0, 1)

fibs.take(10).toList  // List(0, 1, 1, 2, 3, 5, 8, 13, 21, 34)
```

Using `LazyList.iterate` (an *anamorphism* — building a structure from a seed):

```scala
val fibs: LazyList[BigInt] =
  LazyList.iterate((BigInt(0), BigInt(1)))((m, n) => (n, m + n)).map(_._1)
```

Similarly, `Seq.unfold` is the equivalent of `LazyList.iterate` for building *finite* sequences and is also an anamorphism:

```scala
val firstTenFibs: Seq[BigInt] =
  Seq.unfold((BigInt(0), BigInt(1))): (m, n) =>
    Some((m, (n, m + n)))
  .take(10)
```

**Sieve of Eratosthenes**

```{index}
single: Sieve of Eratosthenes
```

The classic sieve can be expressed as a corecursive stream.
This `Iterator`-based version produces an infinite stream of primes:

```scala
def era(ns: Iterator[Int]): (Int, Iterator[Int]) =
  val p = ns.next()
  (p, ns.filter(_ % p != 0))

val primes: Iterator[Int] =
  Iterator.iterate((0, Iterator.from(2)))((_, ns) => era(ns))
    .drop(1)
    .map(_._1)

primes.take(10).toList  // List(2, 3, 5, 7, 11, 13, 17, 19, 23, 29)
```

:::{note}
Both Fibonacci and the Sieve are examples of *{index}`corecursion<! corecursion>`* (also called *anamorphism* or *unfold*):
instead of consuming a structure by recursing down to a base case (*catamorphism* / fold),
they *produce* a potentially infinite structure by repeatedly applying a step function to a seed.
`LazyList.iterate` and `Seq.unfold` are the canonical ways to express this pattern in Scala.
:::

### Modularity and dependency injection in the functional style

```{index}
single: functional programming; dependency injection
single: modularity
```

In the functional programming paradigm, first-class functions, i.e., the ability to pass functions as argument values to other functions, methods, and constructors, provides an alternative modular composition mechanism to the object-oriented ones discussed previously.

The [iterators example](https://github.com/lucproglangcourse/iterators-scala) illustrates functional modularity in its `functional/modular` package.

## Defining algebraic data types

Most structures fall into one of these categories:

- nonrecursive/scalars: boolean, finite enumerations (including numeric types), try
- sublinear structures: (infinite set of) natural numbers, option
- linear structures: lists, maps
- nonlinear structures: trees, graphs, many custom domain models

```{index}
single: algebraic data type
single: algebraic data type; recursive
single: sum type
seealso: algebraic data type; pattern matching
```

The fundamental building blocks of these *algebraic data types* are
related to those discussed in {ref}`secdomainmodelsoo`:

- (disjoint) sum: variation
- product (tuple, record) of a given arity: aggregation
- recursion (at the type level)
- type parameters (genericity)

Using these building blocks, we can express the `Shape` domain model from the examples above as an algebraic data type:

```haskell
Shape = Circle(Int)
      | Rectangle(Int, Int)
      | Group(Seq(Shape))
      | Location(Int, Int, Shape)
```

We can separately define behaviors on Shapes as functions. Here is an example that illustrates this approach:

- [shapes-oo-scala](https://github.com/lucproglangcourse/shapes-oo-scala)
- [expressions-scala](https://github.com/lucproglangcourse/expressions-scala)

We identify the following structural and behavioral concerns:

- structure
- content
- traversal
- processing

So far, structure and content are combined within the definition of an algebraic data type, while traversal and processing are combined within the definition of a behavior on that algebraic data type.

### Separation of structural concerns

```{index}
single: algebraic data type; structural decomposition
single: polymorphism; parametric
```

We can, however, achieve a separation between structure and content with the help of *parametric polymorphism*, that is, making the algebraic data type *generic* in terms of the content.
The predefined collections are an example of this separation, as well as the [generic org chart](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchartGeneric.sc) example.

## Behaviors on algebraic data types

The following are additional examples of behaviors on algebraic data types.
As expected, for recursive types, the behaviors are typically recursive as well.

- [simple org charts](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchart.sc)
- [generic org charts](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchartGeneric.sc)
- [simple natural numbers](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/nat.sc)
- [expressions-scala](https://github.com/lucproglangcourse/expressions-scala)
- [shapes-oo-scala](https://github.com/lucproglangcourse/shapes-oo-scala)

In these examples, the traversal and processing concerns identified above remain combined.

### Behaviors based on recursive thinking

```{index}
single: enum
single: structural recursion
```

To understand recursive thinking, let us explore the familiar [shapes example](https://github.com/lucproglangcourse/shapes-oo-scala).
Like `Tree` in the [object-oriented chapter](30-objectoriented.md), `Shape` uses a Scala `enum` to declare a closed set of alternatives, each with its own fields. `Location` and `Group` can contain other shapes, so the same definition describes both leaf and composite nodes and lets the compiler check whether a pattern match covers every case.
We'll start with a suitable algebraic type definition and some sample instances:

```scala
enum Shape:
  case Rectangle(width: Int, height: Int)
  // ...
  case Location(x: Int, y: Int, shape: Shape)
  case Group(shapes: Shape*)

val r = Rectangle(20, 40)
val q = Rectangle(20, 40)
val p = Rectangle(20, 30)

val g = Group(r, Group(q, p), Location(10, 15, r))
```

Let's now try to implement a `countGroup` behavior.
This is incomplete but should compile;
`???` is a convenient placeholder for "not yet implemented" (NYI).

```scala
def countGroup(s: Shape): Int = s match
  case Rectangle(w, h) => 0
  case Location(x, y, c) => ???
  case Group(shapes*) => ???
```

As expected, `countGroup` returns 0 for rectangles but would raise a `NYI` exception for group or location nodes.

Now we need to apply recursive thinking:

- For location, the child might have group nodes.
- For group, the current node is a group node, plus the children might have group nodes.

Accordingly:

```scala
def countGroup(s: Shape): Int = s match
  case Rectangle(w, h) => 0
  case Location(x, y, c) => countGroup(c)
  case Group(shapes*) =>
    var sum = 1
    for c <- shapes do
      sum += countGroup(c)
    sum
```

Now `countGroup(g)` returns 2 as expected, though this is a Java-style, imperative implementation.
Equivalently, we can use the `foreach` method instead of the so-called for comprehension:

```scala
case Group(shapes*) =>
  var sum = 1
  shapes.foreach: c =>
    sum += countGroup(c)
  sum
```

Now...drum roll...we have an opportunity to convert this code into functional, applicative, immutable style:

```scala
case Group(shapes*) =>
  1 + shapes.map(c => countGroup(c)).sum
```

where map transforms each item in a collection with the result of applying the given function to the item and sum adds all the items in a collection.

Some points to think about:

- Which design pattern describes the function we pass to the `map` method?
- How would you compare these three implementations in terms of whatever functional and/or nonfunctional criteria you can think of?

### Separation of behavioral concerns

```{index}
single: algebraic data type; behavioral decomposition
```

A question that comes to mind is whether they can be separated, similarly to the predefined higher-order methods on collections, such as `foldLeft`, `foldRight`, `map`, etc.
These methods go a step further than the Visitor pattern or our equivalent recursive behaviors:
They handle the *traversal* concern for us and separate it from the *processing* concern, which we handle by providing a suitable argument function.

- [functions on lists (reverse)](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/functionsOnLists.sc)
- [functions on streams (potentially infinite lists with memoization)](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/functionsOnStreams.sc)

This question has a two-part answer:
Yes, we can define custom implementations of such higher-order behaviors for our own algebraic data types.
In addition, and this is where it gets really interesting, we can have a single, universal implementation that works for all algebraic data types where the children of any node are either fixed in number or stored in a collection that has a `map` method.

Another, seemingly esoteric, question is whether we can pull out recursion itself as a functional pattern.
Yes, we can.
In [this factorial example](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/factorial.sc),
the `Y`-combinator handles the *recursion* concern *for behaviors* and separates it from the concern of what should happen in each step of the recursion.

We will soon study the equivalent idea at the type level.

## A closer look at predefined behaviors on lists

In this section, we take a look "under the hood" of some key predefined behaviors on lists.

In terms of performance, we must keep in mind that [lists are head/tail-optimized](https://www.scala-lang.org/api/current/scala/collection/immutable/List.html).
In other words, these are basically singly-linked lists, so any behaviors where we access the first node of the list are constant-time, while behaviors involving nodes further down in the list are linear-time.
In practice, acceptable performance usually means linear time for behavior where we process the entire list.

```{index}
single: space complexity
```

In addition, we need to be aware of *space complexity*.
Clearly, we are already using space for the arguments we are about to pass to the behavior and are willing to dedicate space to the result we are getting back, so the focus is on *additional* temporary space on the stack, which we like to keep constant if possible.
(This discussion is closely related to {ref}`subsecconstantspace`, where the assumption is that the arguments and the result are stored *externally*.)

```{index}
single: ! tail recursion
single: recursion; tail recursion
single: recursion; accumulator
single: list; recursive processing
seealso: tail recursion; space complexity
```

*Tail recursion*, where the very last step in a method or function body is the recursive invocation of the method itself, is an effective technique for achieving constant-space complexity as long the behavior can be expressed in a tail-recursive way.
In some cases, we can rewrite an implementation in a tail-recursive way by introducing an *accumulator* argument, where we essentially build up the result in the accumulator and then return that result once we reach the base case of the recursion.
A tail-recursive implementation can easily be transformed to a `while` loop by introducing a mutable variable to represent the progress into the list structure.
This [reverse example](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/functionsOnLists.sc) illustrates these concepts and techniques in more detail.

```{index}
single: fold; left
single: fold; right
single: foldRight
```

Here are some observations:

- `foldLeft` is usually what we want: *linear-time* and *constant-space* (naturally tail-recursive).
- `foldRight` is *linear-time* and *linear-space* (*not* tail-recursive) but goes with the natural head-tail structure of the list.
- `xs.foldRight(z)(f) == xs.reverse.foldLeft(z)(g)` where `g` is `f` with the arguments switched.

To look at the actual Scala library implementations of these functions, first find desired method in the API documentation, expand, look for *definition classes*, follow the link to the leftmost definition class, then the link to that class's Scala source, and finally look for the actual method.
For performance reasons, these professional implementations tend to appear more complex than we might expect.
Here are some examples:

- [foreach](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/immutable/List.scala#L386)
- [foldLeft](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/LinearSeqOptimized.scala#L118)
- [reverse](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/immutable/List.scala#L394)
- [foldRight](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/immutable/List.scala#L404)
- [map](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/immutable/List.scala#L280)
- [length](https://github.com/scala/scala/blob/v2.12.4/src/library/scala/collection/LinearSeqOptimized.scala#L47)

:::{note}
The Scala standard library source is available in the [Scala 3 repository](https://github.com/scala/scala3) and the [Scala 2 repository](https://github.com/scala/scala). Collection operations like `foreach`, `foldLeft`, `map`, and `foldRight` are defined in the `scala.collection` package; the [Scala 3 collection API documentation](https://scala-lang.org/api/3.x/) is the most up-to-date reference.
:::

For more details on space complexity and tail recursion, please take a look at these references:

- [Tail Recursion in Scala](https://kartikiyer.com/2020/08/04/tail-recursion-in-scala)
- [Functional Programming Recursion Styles, Correctness, and Efficiency](https://john.cs.olemiss.edu/~hcc/csci555/notes/RecursionStyles/RecursionStylesScala.html)
- [tail recursion, trampolines, and continuations](http://blog.richdougherty.com/2009/04/tail-calls-tailrec-and-trampolines.html) (advanced)

## Separation of concerns at the type level

:::{note}
This section is aimed primarily at graduate students, but advanced undergraduates are encouraged to work through it as well.
:::

```{index}
single: separation of concerns; type-level
```

In the list folds we just examined, the library handles the traversal while the caller supplies the operation to apply at each step. Could we reuse that division of labor for a different recursive structure, such as a tree? To do so, we describe the shape of a single layer separately from the recursion that connects those layers. Formalizing recursive algebraic data types as initial F-algebras gives us a way to make that separation precise.

### Key concepts

We first need to define some key concepts:

:::{note}
**Definition (Endofunctor)**

An *{index}`(endo)functor<! endofunctor>`* is a type constructor (generic collection) with a `map` method satisfying the *{index}`identity<single: endofunctor; identity law>`* and *{index}`composition<single: endofunctor; composition law>`* laws:

```scala
c.map(identity) == c
c.map(g compose f) == c.map(f).map(g)
```

Some familiar examples of endofunctors are `Option`, `List`, and generic trees such as the [org chart example](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchartGeneric.sc).
:::

:::{note}
**Definition (F-algebra and catamorphism)**

An *{index}`F-algebra<! F-algebra>`* is a pair `(carrier, algebra)` where `carrier` is a type and `algebra :: F[carrier] => carrier` maps the functor `F` applied to the {index}`carrier<single: F-algebra; carrier>` into the carrier.
A *{index}`catamorphism<! catamorphism>`* (`cata`, generalized `fold`) folds an F-algebraic structure down to a result value of type `carrier`.
:::

:::{note}
**Definition (F-coalgebra and anamorphism)**

An *{index}`F-coalgebra<! F-coalgebra>`* is a pair `(carrier, coalgebra)` where `coalgebra :: carrier => F[carrier]` generates the next layer of the structure from a seed value.
An *{index}`anamorphism<! anamorphism>`* (`unfold`) builds up a data structure from a seed using an F-coalgebra.
:::

- The `Fix`-combinator handles the *recursion* concern *for structures* and separates it from the nature of the structure itself.
- *{index}`Initial F-algebra<single: ! F-algebra; initial>`*: the least fixpoint of the functor `F`, equivalent to our original recursive type, obtained by applying the `Fix`-combinator to `F`.
- We get our original recursive behaviors back by combining `cata` and our specific F-algebraic version of the behavior.

### Practical applications

```{index}
single: recursion scheme
```

F-algebras are used in practice wherever a program needs to separate the *shape* of a recursive data structure from the *logic* that processes it:

- **Error-accumulating validation** (Cats `Validated`): instead of failing fast on the first error (as `Either` does), an F-algebra-based approach accumulates all validation errors using a semigroup.
- **Recursive data processing with the Droste library**: the [Droste](https://github.com/higherkindness/droste) library for Scala provides generic `cata`, `ana`, `hylo`, and `para` operators over any fixpoint type, enabling concise, reusable recursion schemes.
- **Compiler IR transformations**: the tree-rewriting passes in production compilers (e.g., optimisation, CPS conversion) are naturally expressed as catamorphisms over the abstract syntax tree functor.

### Examples

It is perhaps best to look at some conventional and F-algebra-based examples side-by-side:

- [expressions-scala](https://github.com/lucproglangcourse/expressions-scala) versus [expressions-algebraic-scala](https://github.com/lucproglangcourse/expressions-algebraic-scala)
- [shapes-oo-scala](https://github.com/lucproglangcourse/shapes-oo-scala) versus [expressions-algebraic-scala](https://github.com/lucproglangcourse/expressions-algebraic-scala): the conventional recursive-ADT approach (shapes-oo) and the F-algebraic approach (expressions-algebraic) placed side by side. In the F-algebraic version, the recursive knot is untied by separating the functor `ShapeF` from its fixpoint `Fix[ShapeF]`, so that behaviours (evaluation, printing) can be expressed as non-recursive F-algebras.

See the [Droste recursion-scheme examples](https://github.com/lucproglangcourse/droste-explorations-scala/) for more.

### What `Fix` does

```{index}
single: ! Fix
single: fixed point; recursive type
single: type constructor
```

In Scala, a declaration such as `Fix[F[_]]` takes a *higher-kinded* parameter: `F` is a type constructor with one type argument, like `List` or `Option`, rather than a type such as `List[Int]` or `Option[Int]`. `F[A]` describes one layer with children of type `A`. To tie the recursive knot, `Fix[F]` wraps one layer of type `F[Fix[F]]`: each child is itself a `Fix[F]`. This forms the *fixpoint* of `F`, giving values of different depths the same type instead of a different nested type at each depth.

For instance, we can represent the familiar aggregation of an item and an (optional) next node using the functor `F[A] = (Int, Option[A])`.
This enables us to define linked lists:

```scala
(1, Some((2, Some((3, None)))))
```

The problem is that the types of these lists are nested:

```scala
scala> (1, Some((2, Some((3, None)))))
res0: (Int, Some[(Int, Some[(Int, None.type)])]) = (1,Some((2,Some((3,None)))))
```

so that lists of different lengths have different types.

By using a suitable `Fix` over our functor, they all end up having the *same* type, namely `Fix`:

```scala
case class Fix(unFix: (Int, Option[Fix]))

scala> Fix((1, Some(Fix((2, Some(Fix((3, None))))))))
res1: Fix = Fix((1,Some(Fix((2,Some(Fix((3,None))))))))
```

That's why we usually define such types recursively to begin with.

### Generalized fold (catamorphism)

```{index}
single: fold; generalized
single: recursion scheme; catamorphism
seealso: catamorphism; F-algebra
seealso: catamorphism; fold
```

The next question is what the implementation of the universal fold method for `Fix` looks like, also known as the *catamorphism*.
Continuing with our `Fix` over `(Int, Option[A])` example, we perform recursion over this functor by using `map`, which preserves the first component and invokes a suitable `map` on the second component of the pair:

```scala
case class Fix(unFix: (Int, Option[Fix])):
  def cata[B](f: ((Int, Option[B])) => B): B =
    f((this.unFix._1, this.unFix._2.map(_.cata(f))))
```

Now we can define *algebras* on our functor, such as:

```scala
def sum(arg: (Int, Option[Int])): Int = arg match
  case (i, None) => i
  case (i, Some(s)) => i + s

res1.cata(sum) // 6
```

These are very similar to visitors without the responsibility to traverse the structure.
That is why they are not recursive.
Instead, the catamorphism takes care of the recursion.

:::{note}
**Reading Scala 3 typeclass signatures**

A *{index}`typeclass<! typeclass>`* specifies operations separately from the types they work on. An *instance* supplies those operations for a particular type or type constructor. Scala 3's `given` declares a contextual value, such as a typeclass instance. A method with a parameter like `(using functor: Functor[F])` asks for that instance. The compiler can supply a matching instance automatically, or the caller can pass one explicitly with `(using myFunctor)`.

A *context bound* is shorthand for this requirement. In the examples later in the chapter, `[A: Monoid]` requires a `Monoid[A]` for an element type such as `Int`. In `[F[_]: Monad]`, `F` is a one-argument type constructor, just as in `Fix`: if `F` is `Option`, then `F[Int]` is `Option[Int]`. The bound requires a `Monad[F]` that supplies operations for that constructor at any element type.
:::

To generalize the example, think of the pseudocode `f(unFix.map(child => child.cata(f)))`: first fold the children, then pass their results to the algebra `f`. Scala cannot call `.map` on an arbitrary `F[Fix[F]]` just because `F` takes one type argument. The full Scala 3 version declares the type parameter `F[_]` and uses a contextual parameter, `(using functor: Functor[F])`, to obtain the operation that maps over one layer:

```scala
import cats.Functor

/** Represents a recursive structure by wrapping one layer of its shape. */
case class Fix[F[_]](unFix: F[Fix[F]]):
  /** Collapses a finite structure from the children up. Not stack-safe on deep inputs. */
  def cata[B](f: F[B] => B)(using functor: Functor[F]): B =
    val foldedChildren: F[B] = functor.map(unFix)(child => child.cata(f))
    f(foldedChildren)
```

For an arbitrary *carrier type* `B`, the argument `f` of type `F[B] => B` is an `F`-algebra.
The initial `F`-algebra has carrier `Fix[F]` and wraps a layer of type `F[Fix[F]]` with the `Fix` constructor. The catamorphism `cata` produces the unique structure-preserving mapping (homomorphism) from that initial algebra to the algebra given by `f`.

### Key insights

Taking an F-algebraic perspective brings out structural similarities among non-generic types such as `Nat`, `Expr`, and `Shape` and generic types such as `List`, `Tree`, and `OrgChart`. To see the similarities, compare an `Option`, which holds at most one element, with a `List`, whose nonempty case holds an element and a tail. Then compare a list's single tail with a tree node that can have several children. What structure would generalize a tree further, and how would each representation express an *empty* structure?

```{index}
single: stack safety
seealso: stack safety; tail recursion
```

Now trace `cata` on the linked nodes above until you reach the last node, whose next link is `None`. Why does the generic `cata` need no explicit branch for that case, and when does it stop recursing? Check what work remains after a recursive call returns. Does that make this implementation tail-recursive? Consider whether you could make the fold stack-safe and when that would matter.

On the behavioral side, we recognize the great potential for code reuse resulting from common abstractions:

- [Cats library of high-level abstractions](https://typelevel.org/cats)
- [Droste library of recursion schemes](https://github.com/higherkindness/droste)
- Various other [Typelevel.scala projects](https://typelevel.org/projects)

For more details on F-algebras and datatype-generic programming, please take a look at these references:

- [Advanced Functional Programming with Scala](https://gist.github.com/jdegoes/97459c0045f373f4eaf126998d8f65dc)
- [Understanding F-Algebras](https://www.fpcomplete.com/user/bartosz/understanding-algebras)
- [Gibbons: origami programming](https://www.cs.ox.ac.uk/jeremy.gibbons/publications/origami.pdf) (advanced)
- [Oliveira & Cook: F-algebras in Java](http://www.cs.utexas.edu/~wcook/Drafts/2012/ecoop2012.pdf) (advanced)
- [Joe Warren's four ways to make change in Scala](http://www.doscienceto.it/blog/posts/2020-09-16-change.html)
- [Patrick Thomson's blog post series on recursion schemes](https://blog.sumtypeofway.com/archive.html)

If you want to dig a bit deeper, check out a generalization of `map` called [traverse](https://www.cs.ox.ac.uk/jeremy.gibbons/publications/iterator.pdf).
Some of our examples include implementations of `traverse`.

## Other useful abstractions

:::{note}
This section is aimed primarily at graduate students, but advanced undergraduates are encouraged to work through it as well.
:::

The generalized fold used `Functor[F]` to obtain `map` without committing to a particular structure. We can use the same approach to obtain other operations: `Monoid` tells a fold how to combine values, while `Monad` tells a pipeline how to sequence steps in a context such as `Option` or `List`.

### Monoid

```{index}
single: ! monoid
single: monoid; associative law
single: monoid; identity element
seealso: monoid; fold
```

A [Monoid](https://en.wikipedia.org/wiki/Monoid_(disambiguation)) is a type with an associative binary operation and an identity element.
(This is equivalent to a semigroup with an identity element.)
Examples include:

- integers with addition and zero
- integers with multiplication one
- lists with append and the empty list
- strings with concatenation and the empty string

The *monoid laws* arise from the monoid's definition: the operation must be associative, and the identity element must be a left and right identity.

The [Cats](https://typelevel.org/cats/) library provides a `Monoid` typeclass along with instances for common types. In the example below, the same `sum` starts with the instance's `empty` value and combines elements with `|+|`; the instance determines whether that means addition or concatenation:

```scala
import cats.Monoid
import cats.syntax.semigroup.*   // enables |+| operator

// Monoid[Int] uses addition; empty = 0
Monoid[Int].combine(3, 4)              // 7
Monoid[Int].empty                      // 0
Monoid[Int].combineAll(List(1, 2, 3))  // 6

// Monoid[String] uses concatenation; empty = ""
Monoid[String].combine("hello", " world")  // "hello world"

// |+| is the infix alias for combine
"foo" |+| "bar"          // "foobar"
List(1, 2) |+| List(3)  // List(1, 2, 3)

// Any type with a Monoid can be folded for free
def sum[A: Monoid](xs: List[A]): A = xs.foldLeft(Monoid[A].empty)(_ |+| _)
sum(List("a", "b", "c"))  // "abc"
sum(List(1, 2, 3))        // 6
```

In `sum`, `Monoid[A]` retrieves the instance provided by the `[A: Monoid]` context bound. The function works for any type `A` for which that instance is available.

### Monad

```{index}
single: ! monad
single: monad; pure
single: monad; bind
seealso: monad; for comprehension
```

A [Monad](https://en.wikipedia.org/wiki/Monad_(functional_programming)) is a type constructor (generic container) with two operations:

- `pure` (also called `point`, `return`, or `unit`): lifts a plain value into the context — e.g., `Some(x)`, `List(x)`.
- `flatMap` (also called `bind`): sequences a context-aware computation — i.e., applies a function that itself returns a wrapped value.

```{index}
single: monad; computational context
```

Monads represent the *context* in which a computation runs, allowing the concern of context management to be separated from the computation itself. The wrapper types introduced earlier in this chapter are all monads:


| Type | Context | What `flatMap` does |
| :--- | :--- | :--- |
| `Option[A]` | Possible absence of a value | Short-circuits to `None` if any step is absent |
| `Try[A]` | Possible failure with an exception | Short-circuits to `Failure` if any step throws |
| `Either[E, A]` | Possible failure with an error value | Short-circuits to `Left` if any step fails |
| `List[A]` | Nondeterminism (multiple possible results) | Applies the function to every element and concatenates results |
| `Future[A]` | Asynchronous (background) computation | Sequences the next step to run after this one completes |
| `Id[A]` | No context (identity) | Equivalent to plain function application |



The Scala standard library does not define a unified `Monad` abstraction — it simply provides `flatMap` and `map` on each type individually. Cats provides the abstraction explicitly. In `addIfPresent` below, the Cats syntax imports let the `for` comprehension use `flatMap` and `map` from the instance for `F`. The arithmetic stays the same whether the instance skips a missing value or enumerates pairs from two lists:

```scala
import cats.Monad
import cats.syntax.flatMap.*   // enables >>= / flatMap syntax
import cats.syntax.functor.*   // enables map syntax

// Option as a Monad
val m = Monad[Option]
m.pure(42)                                   // Some(42)
m.flatMap(Some(3))(x => Some(x * 2))         // Some(6)
m.flatMap(None: Option[Int])(_ => Some(0))   // None

// for-comprehension desugars to flatMap + map (works for any Monad)
def addIfPresent[F[_]: Monad](fa: F[Int], fb: F[Int]): F[Int] =
  for
    a <- fa
    b <- fb
  yield a + b

addIfPresent(Option(3), Option(4))      // Some(7)
addIfPresent(Option(3), None)           // None
addIfPresent(List(1, 2), List(10, 20))
// List(11, 21, 12, 22) — all combinations (nondeterminism)
```

The `[F[_]: Monad]` context bound makes `addIfPresent` work for *any* monad — `Option`, `List`, `Either`, `Future`, or a custom type — without changing the implementation.

### Observations

- The Scala standard library provides `flatMap` and `map` on many types, making `for` comprehensions work uniformly. What it does not define is a common `Monad` abstraction across those types.
- The [Cats](https://typelevel.org/cats/) library fills this gap using the *typeclass pattern*: it defines `Monad[F[_]]` as a typeclass and provides instances for `Option`, `List`, `Either`, `Future`, `Id`, and many others, as well as tools for defining your own instances.
- Examples of the typeclass pattern we have already seen in this chapter are the `Functor` and `Traverse` instances in the expressions and shapes examples.
- The [Cats documentation](https://typelevel.org/cats/) is the primary reference for these abstractions.

:::{tip} NFR Scorecard
For the functional techniques demonstrated here:

- **Testability — Strong.** We can supply input directly to the window transformation and test what it emits independently of the console.
- **Reliability — Strong for modeling alternatives.** ADTs and exhaustiveness checking help reveal omitted cases, but not incorrect behavior within a case.
- **Maintainability — Strong.** Separating the transformation from I/O lets us change window policy in one place.
- **Constant-space scalability — Strong for live window state.** `Iterator.scanLeft` can process incrementally at fixed capacity. Fresh snapshots may raise allocation costs, and retaining the output or using deep non-tail recursion can defeat a whole-program space bound.
:::

## Practice

1. **Contrast `foldLeft` and `scanLeft`.** Write a pure Scala 3 function that computes running min/max pairs over an `Iterator[Int]`. Explain why `foldLeft` alone cannot produce the intermediate history and why `.drop(1)` is needed after `scanLeft`.
2. **Verify lazy streaming.** Pass an unbounded iterator (`Iterator.from(1).map(_.toString)`) into `slidingWindows(3, ...)` and consume only the first five windows with `.take(5).toVector`. Explain why calling `.toList` before `.take(5)` fails to terminate.
3. **Model a domain with an `enum` ADT.** Define a Scala 3 `enum` for simple arithmetic expressions (`Const`, `Neg`, `Add`, `Mul`) and write a total recursive `eval` function using pattern matching. Check what the compiler reports if you omit one case.
4. **Reify failure without exceptions.** Refactor a nested `try`-`catch` fallback chain that parses two optional integer settings into a flat `Option`/`Try` pipeline using `toIntOption` and `orElse`, and compare how each version handles non-numeric input.

5. **Separate allocation from retention.** One implementation updates a fixed-capacity ring in place; another copies the whole current window on each update. For each, compare peak live storage and cumulative allocation when the caller consumes each window immediately. What must the caller do to keep an independent history in each version, and how much storage would that take?

## Where we go next

The functional paradigm treats computation as the evaluation of mathematical functions, emphasizing immutability, first-class and higher-order functions, recursion, and algebraic data types. These properties enable equational reasoning, compositional design, and strong static guarantees via the type system. Compared with the [imperative paradigm](20-imperative.md), functional code avoids mutable state and side effects; compared with the [object-oriented paradigm](30-objectoriented.md  ), it shifts the emphasis from class hierarchies to function composition and algebraic structure.

In the [program representation chapter](50-representationinterpretation.md), we put algebraic data types and structural recursion directly to work "under the hood": we represent programs as abstract syntax trees, formalize their meaning with structured operational semantics (SOS), and translate those rules directly into a Scala 3.9.0 LTS interpreter.

## Further reading

- **Jeremy Gibbons, [*Origami Programming* (2003)](http://www.cs.ox.ac.uk/publications/publication2335-abstract.html).** Introduces folds and unfolds as general-purpose recursion patterns.
- **Luca Cardelli and Peter Wegner, [*On Understanding Types, Data Abstraction, and Polymorphism* (1985)](http://lucacardelli.name/papers/onunderstanding.a4.pdf).** Foundational paper on parametric, inclusion, and ad-hoc polymorphism.
- **[Typelevel Cats documentation](https://typelevel.org/cats/).** Practical guide to functors, monads, and typeclass abstractions in Scala.
- **[Droste recursion-schemes library](https://github.com/higherkindness/droste).** Scala implementation of catamorphisms, anamorphisms, and F-algebras.
- **Bartosz Milewski, [*Category Theory for Programmers* (2018)](https://bartoszmilewski.com/2014/10/28/category-theory-for-programmers-the-preface/).** Accessible introduction to the categorical foundations of functional programming.
- **[Scala 3 Book](https://docs.scala-lang.org/scala3/book/).** Authoritative reference for the Scala 3 functional features used in this chapter.
- **Paul Chiusano and Rúnar Bjarnason, *Functional Programming in Scala* (Manning, 2014).** Deep treatment of pure functional design, effect types, and monads.
- **Miran Lipovača, [*Learn You a Haskell for Great Good!*](http://learnyouahaskell.com/chapters).** Approachable introduction to Haskell and typeclasses that illuminates Scala's abstractions.

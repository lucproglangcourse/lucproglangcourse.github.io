# The Object-Oriented Programming Paradigm

In this chapter, we recap the object-oriented programming paradigm with examples in Scala.
As discussed, we take object-oriented code to mean code that includes definitions of domain models, i.e., basic domain- or application-specific abstractions, or uses object-oriented frameworks (as opposed to general-purpose object-oriented libraries).

:::{note} NFR Design Forces
- **Testability:** Can we substitute a recording observer for console output?
- **Reliability:** Does the observer receive a stable snapshot or an alias to mutable state?
- **Maintainability:** Which interface lets the window logic and output evolve separately?
- **Constant-space scalability:** Does introducing an observer preserve the window bound, and who controls the lifetime of snapshots?
:::

## Core elements

The object-oriented paradigm is characterized by **modeling computation in terms of objects**.
Objects encapsulate both state (fields) and behavior (methods),
and interact with one another through message passing (method calls).

### Encapsulation

- **Objects** bundle data (fields) with the operations (methods) that manipulate that data.
- Provides a unit of modularity and information hiding.

### Classes and Instances

- **Classes** define the blueprint of objects.
- **Instances** (objects) are created from classes.

### Inheritance

- Mechanism to define new classes that reuse, extend, or modify behavior of existing classes.
- Promotes code reuse and classification hierarchies.

### Polymorphism

- The ability to treat objects of different classes uniformly through a common interface.
- Achieved through method overriding and dynamic dispatch.

### Abstraction

- **Abstract classes** and **interfaces/traits** define contracts without full implementation.
- Supports flexible design and separation of concerns.

### Other Elements

- **Message passing**: method invocation as the key interaction mechanism.
- **Constructors/destructors**: control object lifecycle.
- **Operator overloading** (in some languages like C++ and Scala).

### Examples Across Languages

```{list-table}
:header-rows: 1

* - Element
  - C++
  - Java
  - Scala
  - Python
* - Class definition
  - `class Point { int x,y; };`
  - `class Point { int x, y; }`
  - `class Point(var x:Int, var y:Int)`
  - `class Point:\n    def __init__(self,x,y): ...`
* - Object creation
  - `Point p;`
  - `Point p = new Point();`
  - `val p = Point(0,0)`
  - `p = Point(0,0)`
* - Encapsulation
  - `private int x;`
  - `private int x;`
  - `private var x = 0`
  - Convention: `_x = 0`
* - Inheritance
  - `class C: public B { ... };`
  - `class C extends B { ... }`
  - `class C extends B`
  - `class C(B): ...`
* - Polymorphism (override)
  - `virtual void f();`
  - `@Override void f()`
  - `override def f = ...`
  - `def f(self): ...` (runtime override)
* - Abstract / interface
  - `virtual void f()=0;`
  - `interface I { void f(); }`
  - `trait T { def f: Int }`
  - Abstract base class (`abc` module)
* - Message passing
  - `p.move(1,2);`
  - `p.move(1,2);`
  - `p.move(1,2)`
  - `p.move(1,2)`
* - Constructor
  - `Point(): x(0), y(0) {}`
  - `Point() { this.x=0; }`
  - `class C(x:Int)` with body
  - `def __init__`
* - Destructor / finalizer
  - `~Point(){...}`
  - `protected void finalize(){}`
  - `def finalize() = ...` (deprecated)
  - `__del__` (rarely used)
```

### Discussion

Object-oriented programming emphasizes *modularity*, *reuse*, and *extensibility*.
It allows modeling of real-world entities and systems through interacting objects.
Despite paradigm shifts (functional, reactive, declarative), OOP remains dominant in
many mainstream languages, often blended with imperative and functional features.

(making-command-line-applications-testable)=
## Making command-line applications testable

The sliding-word script in chapter [](20-imperative.md) satisfies the [shared sliding-window specification](#sliding-window-specification), but it reads from the console, mutates a queue, and prints after each update in one tangled loop. We can keep the same loop and move the decisions about where words come from and where windows go to the caller. An output observer is a port: it says what the processor can ask for without saying how the request is fulfilled.

```scala
/** Receives stable snapshots of the current window, oldest word first. */
trait OutputObserver:
  /** Handles one snapshot after an input word has been processed. */
  def accept(window: Vector[String]): Unit

/** Processes each stream with a fresh queue of fixed positive capacity. */
final class SlidingWindow(capacity: Int, output: OutputObserver):
  require(capacity > 0, "window capacity must be positive")

  /** Consumes the input once and emits exactly one snapshot per word. */
  def process(words: Iterator[String]): Unit =
    val window = scala.collection.mutable.Queue.empty[String]
    for word <- words do
      if window.size == capacity then
        val _ = window.dequeue()
      window.enqueue(word)
      // A retained snapshot must not change when the queue is updated again.
      output.accept(window.toVector)
```

If you know Java, a `Consumer<List<String>>` also specifies a single `accept` operation. In Python, you could pass a callable and invoke it with a tuple snapshot. The design transfers: **the caller supplies what to do with each window**. In Scala a lambda can implement the trait because `accept` is its only abstract method.

For the console, supply the same input and formatting as before:

```scala
val words = scala.io.Source.stdin.getLines()
  .flatMap(_.split("\\s+")).filter(_.nonEmpty)
val printWindow: OutputObserver = window => println(window.mkString(" "))
new SlidingWindow(3, printWindow).process(words)
```

For the test, supply a finite iterator and a recording observer. Check the whole sequence, not just the final state: this catches both incorrect eviction and missing updates.

```scala
val recorded = scala.collection.mutable.ArrayBuffer.empty[Vector[String]]
val recordWindow: OutputObserver = window =>
  val _ = recorded += window

new SlidingWindow(3, recordWindow).process(Iterator("asdf", "qwer", "oiui", "zxcv"))
assert(recorded.toVector == Vector(
  Vector("asdf"),
  Vector("asdf", "qwer"),
  Vector("asdf", "qwer", "oiui"),
  Vector("qwer", "oiui", "zxcv")
))
```

The processor still holds at most `capacity` words and hands off one snapshot at a time. Copying the window costs time and space proportional to its size per update; the console observer doesn't retain those snapshots. The test deliberately does, so we can assert on them after processing. We paid for testability with one named abstraction and explicit dependencies, not by accumulating the entire stream in production.

:::{note}
The test shown above only checks whether the total output is correct after processing the entire input given.
So we still have to test the correct interactive behavior of our sliding queue logic, i.e., every time we consume an input value, we produce an output showing the updated queue.
The [console app](https://github.com/lucproglangcourse/consoleapp-java) and [iterators](https://github.com/lucproglangcourse/iterators-scala) examples illustrate how to set up a mini-framework for testing the interactive correctness of our code.
:::

(secdomainmodelsoo)=
## Defining domain models in object-oriented languages

In this section, we'll discuss how to use object-oriented language constructs to define a domain model, i.e., a set of domain-specific building blocks for our application, in contrast with general-purpose library classes.

In typical imperative languages, the basic type abstractions are

- Addressing: pointers, references

- Aggregation: structs/records, arrays

  - Example: a node in a (singly) linked list, consisting of a value and a successor.

- (Structural) recursion: defining a type in terms of itself, usually involves aggregation to be useful

  - Example: a node in a linked list, whose successor is also a node in a linked list.

In typical object-oriented languages, the additional basic type abstractions are

- Variation: tagged unions, multiple implementations of an interface

  - Example: mutable set abstraction

    - add element
    - remove element
    - check whether an element is present
    - check if empty
    - how many elements

  - There are several possible implementations:

    - reasonable: binary search tree, hash table, bit vector (for small underlying domains)
    - less reasonable: array, linked list
    - see also this [table of collection implementations](http://docs.oracle.com/javase/tutorial/collections/implementations)

- Genericity (type parameterization): when a type is parametric in terms of one or more type parameters

  - Example: collections parametric in their element type.

These abstractions are often combined, e.g., aggregation, structural recursion, and genericity all together when defining a tree interface with implementation classes for leaves and interior nodes, where the data values have the same arbitrary type.

```scala
enum Tree[A] deriving CanEqual:
  case Leaf[A](val data: A) extends Tree[A]
  case Node[A](val children: Tree[A]*) extends Tree[A]

scala> import Tree.*

scala> Node(Node(Leaf(3), Leaf(4)), Leaf(5))
val res0: Tree[Int] = Node(ArraySeq(Node(ArraySeq(Leaf(3), Leaf(4))), Leaf(5)))
```

In an object-oriented language, we commonly use a combination of design patterns (based on these basic abstractions) to represent domain model structures and associated behaviors:

- [shapes-android-java](https://github.com/lucoodevcourse/shapes-android-java): Composite pattern applied to a graphical shape hierarchy in Android; shows how a tree of shapes can be drawn and transformed uniformly.
- [SimpleExpressions.java](https://github.com/LoyolaChicagoCode/misc-java/blob/master/src/main/java/expressions/SimpleExpressions.java): a minimal arithmetic expression tree with direct recursive evaluation.
- [VisitorExpressions.java](https://github.com/LoyolaChicagoCode/misc-java/blob/master/src/main/java/vexpressions/VisitorExpressions.java): the same expression hierarchy with the Visitor pattern, separating traversal (evaluation, printing) from the data structure itself.
- [Tree.java](https://github.com/lucoodevcourse/misc-java/tree/master/src/main/java/treesearch/Tree.java): a generic binary tree with search, illustrating recursive structure and generic types in Java.

(object-oriented-scala-as-a-better-java)=
## From familiar object-oriented languages to Scala

Some Scala features have close counterparts in Java or Python; others express familiar designs in a different way. Here are the Scala features we'll build on:

- [unified types](https://docs.scala-lang.org/scala3/book/first-look-at-types.html)
- [standalone higher-order functions (lambdas)](https://docs.scala-lang.org/scala3/book/taste-functions.html)
- [standalone objects](https://docs.scala-lang.org/scala3/book/taste-objects.html)
- [tuples](https://docs.scala-lang.org/scala3/book/taste-collections.html#tuples)
- [advanced enums](https://docs.scala-lang.org/scala3/book/taste-modeling.html#enums), [case classes](https://docs.scala-lang.org/scala3/book/taste-modeling.html#case-classes) and [pattern matching](https://docs.scala-lang.org/scala3/book/domain-modeling-fp.html#modeling-the-operations)
- [traits](https://docs.scala-lang.org/scala3/book/domain-modeling-oop.html): generalization of interfaces and restricted form of abstract classes, can be combined/stacked
- package structure decoupled from folder hierarchy
- [null safety](https://docs.scala-lang.org/scala3/reference/other-new-features/explicit-nulls.html): ensuring at compile-time that an expression cannot be null
- [multiversal equality](https://docs.scala-lang.org/scala3/book/ca-multiversal-equality.html): optionally checking at compile time which types can be compared for equality
- [higher-kinded types](https://earldouglas.com/posts/higher-kinded.html) (advanced topic)

:::{note}
More recent versions of Java (Java 8 and later) have started to echo some of these advances:

- lambda expressions (Java 8)
- default methods in interfaces (Java 8)
- local type inference with `var` (Java 10)
- streams (Java 8)
- records (Java 16)
- sealed classes (Java 17)
- pattern matching in `switch` (Java 21)

These additions narrow the gap between Java and Scala, though Scala's trait system, algebraic data types, and advanced type system features remain more expressive.
:::

We will study these features as we encounter them.

The following examples show how Scala expresses familiar object-oriented designs and where it offers different choices:

- [iterators-scala](https://github.com/lucproglangcourse/iterators-scala)
- [shapes-oo-scala](https://github.com/lucproglangcourse/shapes-oo-scala)
- [expressions-scala](https://github.com/lucproglangcourse/expressions-scala)
- [orgchart.sc](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchart.sc)
- [orgchartGeneric.sc](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchartGeneric.sc)

## Modularity and dependency injection

Object-oriented language constructs can also help us organize the higher-level structure of our code to make the code "better" with respect to certain design principles and code quality requirements.

:::{note}
To wrap your head around this section, you may want to start by recalling/reviewing the [stopwatch example](https://github.com/lucoodevcourse/stopwatch-android-java) from COMP 313/413 (intermediate object-oriented programming).
In that app, the model is rather complex and has three or four components that depend on each other.
After creating the instances of those components, you had to connect them to each other using setters.
*Does that ring a bell?*
In this section and the pertinent examples, we are achieving basically the same goal by plugging two or more Scala traits together declaratively.
:::

### Design goals

We pursue following design goals tied to the nonfunctional code quality requirements:

- *testability*
- *modularity* for separation of concerns
- *reusability* for avoidance of code duplication ("DRY")

In particular, to manage the growing complexity of a system, we usually try to decompose it into its design dimensions, e.g.,

- mixing and matching interfaces with multiple implementations
- running code in production versus testing

We can recognize these in many common situations, including the examples listed below.

In object-oriented languages, we often use classes (and interfaces) as the main mechanism for achieving these design goals.

### Scala traits

Scala traits are *abstract* types that can serve as fully abstract interfaces as well as partially implemented, composable building blocks (mixins).
Unlike Java interfaces (prior to Java 8), Scala traits can have method implementations (and state).
The [Thin Cake idiom](http://www.warski.org/blog/2014/02/using-scala-traits-as-modules-or-the-thin-cake-pattern/) shows how traits can help us achieve our design goals.

:::{note}
**The diamond problem and Scala's linearization**

When a class mixes in multiple traits that define the same method, the question arises: which implementation is used? This is the classical *diamond problem* of multiple inheritance. Scala resolves it through *C3 linearization*: traits are ordered from right to left in the `extends` clause, with the class itself last. The first definition found in this order wins.

```scala
trait A:
  def greet(): String = "Hello from A"

trait B extends A:
  override def greet(): String = "Hello from B"

trait C extends A:
  override def greet(): String = "Hello from C"

class D extends A, B, C
println(D().greet())  // "Hello from C" — C is rightmost, wins
```

For the full rules, see the [Scala 3 documentation on trait parameters and linearization](https://docs.scala-lang.org/scala3/reference/other-new-features/trait-parameters.html).
:::

:::{note}
We deliberately call *Thin Cake* an *idiom* as opposed to a pattern because it is *language-specific*.
:::

We will rely on the following examples for this section:

- [consoleapp-java-sbt](https://github.com/lucproglangcourse/consoleapp-java-sbt)
- [processtree-scala](https://github.com/lucproglangcourse/processtree-scala)
- [iterators-scala](https://github.com/lucproglangcourse/iterators-scala)

First, to achieve testability, we can define the desired functionality, such as `common.IO`, as its own trait instead of a concrete class or part of some other trait such as `common.Main`.
Such traits are *providers* of some functionality, while building blocks that use this functionality are *clients*, such as `common.Main` (on the production side) and `PrintSpec` (on the testing side).
Specifically, in the process tree example, we use `PrintSpec` to test `common.IO` in isolation, independently of `common.Main`.

To avoid code duplication in the presence of the design dimensions mentioned above, we can again leverage Scala traits as building blocks.
Along some of the dimensions, there are three possible roles:

- *provider*, e.g., the specific implementations `MutableTreeBuilder`, `FoldTreeBuilder`, etc.
- *client*, e.g., the various main objects on the production side, and the `TreeBuilderSpec` on the testing side
- *contract*, the common abstraction between provider and client, e.g., `TreeBuilder`

Usually, when there is a common contract, a provider *overrides* some or all of the abstract behaviors declared in the contract.
Some building blocks have more than one role. E.g., `common.Main` is a client of (depends on) `TreeBuilder` but provides the main application behavior that the concrete main objects need.
Similarly, `TreeBuilderSpec` also depends on `TreeBuilder` but provides the test code that the concrete test classes (`Spec`) need.
This arrangement enables us to mix-and-match the desired `TreeBuilder` implementation with either `common.Main` for production or `TreeBuilderSpec` for testing.

The following figure shows the roles of and relationships among the various building blocks of the process tree example.

:::{figure} images/ProcessTreeTypeHierarchy.png
:::

The imperative versions of the [iterators example](https://github.com/lucproglangcourse/iterators-scala) includes additional instances of trait-based modularity in its `imperative/modular` package.
By contrast, the functional versions of this example rely on parameterized types (generics) to achieve a similar outcome.

:::{note}
For pedagogical reasons, the process tree and iterators examples are overengineered relative to their simple functionality:
To increase confidence in the functional correctness of our code, we should test it;
this requires testability, which drives the modularity we are seeing in these examples.
In other words, the resulting design complexity is the cost of testability.
On the other hand, a more realistic system would likely already have substantial design complexity in its core functionality for separation of concerns, maintainability, and other nonfunctional quality reasons;
in this case, the additional complexity introduced to achieve testability would be comparatively small.
:::

### Trait-based dependency injection

In the presence of modularity, [dependency injection](https://en.wikipedia.org/wiki/Dependency_injection) (DI) is a technique for supplying a dependency to a client from outside, thereby relieving the client from the responsibility of "finding" its dependency, i.e., performing *dependency lookup*.
In response to the popularity of dependency injection, numerous DI frameworks, such as Spring and Guice, have arisen.

The Thin Cake idiom provides basic DI in Scala without the need for a DI framework.
To recap, `common.Main` cannot run on its own but declares by extending `TreeBuilder` that it requires an implementation of the `buildTree` method.
One of the `TreeBuilder` implementation traits, such as `FoldTreeBuilder` can satisfy this dependency.
The actual "injection" takes place when we inject, say, `FoldTreeBuilder` into `common.Main` in the definition of the concrete main object `fold.Main`.

### The Dependency Inversion Principle

The [Dependency Inversion Principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle) (DIP), one of the SOLID design principles, states:

:::{note}
- High-level modules should not import anything from low-level modules. Both should depend on abstractions (e.g., interfaces/traits).
- Abstractions should not depend on details. Details (concrete implementations) should depend on abstractions.
:::

Applying these ideas to the process tree and iterators examples, we can map the roles as follows:

- **High-level modules**: `common.Main`, `TreeBuilderSpec`—these orchestrate the overall application logic.
- **Low-level modules**: `MutableTreeBuilder`, `FoldTreeBuilder`—these are specific implementations of a building-block behavior.
- **Abstractions**: the `TreeBuilder` trait—this is the shared contract that both the high-level and low-level modules depend on.
- **Details**: the concrete implementations such as `MutableTreeBuilder`—these know *how* to build a tree but are not imported by high-level modules directly.

Rather than thinking in a strict binary high/low-level classification, it can be more illuminating to arrange the building blocks along a *continuum* from high-level (closer to application intent) to low-level (closer to implementation mechanics):

```
fold.Main / mutable.Main             ← concrete mains (highest level, wires all)
common.Main                          ← application behavior (high-level client)
TreeBuilder                          ← abstraction / contract
FoldTreeBuilder / MutableTreeBuilder ← concrete details (low-level providers)
```

The key insight: `common.Main` depends only on the *abstraction* `TreeBuilder`, not on any concrete implementation.
The concrete `fold.Main` object is the only place where the two sides are connected ("injected").
This arrangement means we can swap in a different implementation—or a test double—without changing `common.Main` at all.

:::{tip} NFR Scorecard
For the `SlidingWindow` refactoring:

- **Testability — Strong.** A recording observer lets tests compare the emitted windows without using the console.
- **Reliability — Conditional.** Immutable snapshots protect observers from later queue mutations, but types alone do not enforce the queue invariant or emission order.
- **Maintainability — Strong.** The observer interface separates the window policy from its output, and the type checker checks implementations against that interface.
- **Constant-space scalability — Strong for window state.** The fixed-capacity queue stays bounded; a recording observer deliberately retains output and has a different space bound.
:::

## Practice

1. **Test snapshot independence.** In `SlidingWindow`, suppose `output.accept` received the mutable `Queue` directly instead of `window.toVector`. Predict what the recording observer test would observe at the end of `process`, and explain why immutable snapshots prevent aliasing bugs.
2. **Add edge-case MUnit tests.** Write MUnit tests for `SlidingWindow` covering empty input, `capacity = 1`, duplicate words, and invalid capacities (`0` and `-1`), verifying exact compliance with the [shared sliding-window specification](#sliding-window-specification).
3. **Trace trait linearization.** Given `class D extends A, B, C` where `B` and `C` both override `greet` from `A`, predict the output of `D().greet()` if you reorder the mixin list to `class D extends A, C, B`. Verify your prediction in Scala 3.9.0.
4. **Apply Dependency Inversion.** Sketch how you would swap `MutableTreeBuilder` for a fake `TreeBuilder` in a unit test of `common.Main` without modifying `common.Main`. Which module depends on which abstraction?

## Where we go next

The object-oriented paradigm extends the imperative model by organizing code around objects—bundles of state and behavior—that communicate through method invocation. Encapsulation, traits, polymorphism, and principles such as Dependency Inversion and the Thin Cake idiom enable modular, testable designs.

Look back at our testable `SlidingWindow` design from earlier in this chapter: we successfully separated the processing logic from its input and output mechanisms, yet the implementation still relies on mutable queue state and testing still requires an observer that records successive results. Could we instead express the computation directly as a transformation from a sequence of input words to a sequence of output windows? That question leads into chapter [](40-functional.md), where we revisit the [sliding-window case study](#functional-sliding-window) using immutable state transitions, higher-order functions, and algebraic data types.

## Further reading

- **Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (Addison-Wesley, 1994).** The canonical catalog of OO design patterns.
- **Robert C. Martin, *Clean Architecture* (Prentice Hall, 2017).** Design principles, including SOLID and Dependency Inversion, applied to system-level architecture.
- **Martin Odersky, Lex Spoon, and Bill Venners, *Programming in Scala* (5th ed., Artima, 2021).** Authoritative Scala reference covering classes, traits, and the object model.
- **[Scala 3 Book](https://docs.scala-lang.org/scala3/book/).** Language reference for the traits, enums, and domain-modeling features used in this chapter.
- **Wikipedia, [SOLID](https://en.wikipedia.org/wiki/SOLID) and [Dependency injection](https://en.wikipedia.org/wiki/Dependency_injection).** Accessible overviews of key OO design principles.

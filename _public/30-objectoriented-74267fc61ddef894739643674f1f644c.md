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

```{index}
single: object-oriented programming
see: OOP; object-oriented programming
```

The object-oriented paradigm is characterized by **modeling computation in terms of objects**.
Objects encapsulate both state (fields) and behavior (methods),
and interact with one another through message passing (method calls).

### Encapsulation

```{index}
single: encapsulation
single: object
```

An **object** bundles data (fields) with the operations (methods) that manipulate it. This makes the object a unit of modularity: callers can use its public operations without knowing how it represents its state. Keeping those representation details out of the public interface is a form of information hiding.

### Classes and Instances

```{index}
single: class
single: class; instance
single: instance
```

A **class** defines a blueprint for objects: it specifies the fields and methods its objects will have. Each object created from the class is an **instance** of that class, with its own values for the instance fields.

### Inheritance

```{index}
single: inheritance
seealso: inheritance; polymorphism
```

**Inheritance** lets us define a new class that reuses, extends, or modifies the behavior of an existing class. It supports code reuse and lets us organize classes into hierarchies that classify more specialized objects under more general ones.

### Polymorphism

```{index}
single: polymorphism
single: polymorphism; inclusion
single: subtype polymorphism
single: method overriding
single: dynamic dispatch
```

**Polymorphism** lets us treat objects of different classes uniformly through a common interface. A class can override a method to provide behavior specific to its objects. When a caller invokes that method through the common interface, dynamic dispatch selects the implementation for the actual object.

### Abstraction

```{index}
single: abstraction
single: abstract class
single: interface
```

**Abstract classes** and **interfaces or traits** let us specify a contract without providing a complete implementation. Callers can depend on what the contract promises while concrete classes decide how to fulfill it. This separation of concerns lets us change or substitute implementations without changing the callers.

### Other Elements

```{index}
single: message passing
single: operator overloading
```

Objects interact primarily through **message passing**: one object invokes a method on another. Constructors and, where the language provides them, destructors help control the lifecycle of an object. Some languages, including C++ and Scala, also support **operator overloading**, so operations on objects can use familiar operator notation.

### Examples Across Languages

The table compares how these concepts appear in four languages. Read across a row to distinguish the underlying idea from the syntax or language convention used to express it.

::::{list-table}
:header-rows: 1

* - Element
  - C++
  - Java
  - Scala
  - Python
* - Class definition
  - ```cpp
    class Point {
     int x,y;
    };
    ```
  - ```java
    class Point {
     int x,y;
    }
    ```
  - ```scala
    class Point(
     var x:Int,
     var y:Int
    ):
      ...
    ```
  - ```python
    class Point:
     def __init__(
      self,x,y
     ): 
       ...
    ```
* - Object creation
  - ```cpp
    Point p;
    ```
  - ```java
    Point p =
     new Point();
    ```
  - ```scala
    val p =
     Point(0,0)
    ```
  - ```python
    p = Point(
     0,0
    )
    ```
* - Encapsulation
  - ```cpp
    private int x;
    ```
  - ```java
    private int x;
    ```
  - ```scala
    private var
     x = 0
    ```
  - ```python
    # Convention
    _x = 0
    ```
* - Inheritance
  - ```cpp
    class C:
     public B {
     //...
    };
    ```
  - ```java
    class C
     extends B {
     //...
    }
    ```
  - ```scala
    class C
      extends B:
      ...
    ```
  - ```python
    class C(B):
     ...
    ```
* - Polymorphism (override)
  - ```cpp
    virtual
     void f();
    ```
  - ```java
    @Override
    void f()
    ```
  - ```scala
    override
     def f = ...
    ```
  - ```python
    def f(self):
     ...
    # runtime
    # override
    ```
* - Abstract / interface
  - ```cpp
    virtual
     void f()=0;
    ```
  - ```java
    interface I {
     void f();
    }
    ```
  - ```scala
    trait T:
      def f: Int
    ```
  - ```python
    # abc module
    class I(ABC):
     @abstractmethod
     def f(self):
      ...
    ```
* - Message passing
  - ```cpp
    p.move(1,2);
    ```
  - ```java
    p.move(1,2);
    ```
  - ```scala
    p.move(1,2)
    ```
  - ```python
    p.move(1,2)
    ```
* - Constructor
  - ```cpp
    Point():
     x(0),y(0) {
    }
    ```
  - ```java
    Point() {
     this.x=0;
    }
    ```
  - ```scala
    class C(
      x: Int):
      // body
    ```
  - ```python
    def __init__(
     self
    ): ...
    ```
* - Destructor / finalizer
  - ```cpp
    ~Point(){
     //...
    }
    ```
  - ```java
    protected
     void finalize(){
     //...
    }
    ```
  - ```scala
    def finalize()
     = ...
    // deprecated
    ```
  - ```python
    def __del__(
     self
    ): ...
    # rare
    ```
::::

### Discussion

Object-oriented programming emphasizes *modularity*, *reuse*, and *extensibility*.
It allows modeling of real-world entities and systems through interacting objects.
Despite paradigm shifts (functional, reactive, declarative), OOP remains dominant in
many mainstream languages, often blended with imperative and functional features.

(making-command-line-applications-testable)=
## Making command-line applications testable

```{index}
single: command-line application; separation of concerns
single: separation of concerns; computation and I/O
single: refactoring; object-oriented decomposition
single: sliding window; object-oriented implementation
single: queue; mutable sliding window
single: mutable state; encapsulation
single: callback
single: design pattern; Observer
single: port
```

The sliding-word script in [](20-imperative.md) satisfies the {ref}`shared sliding-window specification <sliding-window-specification>`, but it reads from the console, mutates a queue, and prints after each update in one tangled loop. We can keep the same loop and move the decisions about where words come from and where windows go to the caller. An output observer is a port: it says what the processor can ask for without saying how the request is fulfilled.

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

```{index}
single: immutability; snapshot independence
single: sliding window; snapshot independence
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

```{raw:typst}
#block(breakable: false)[
```

:::{note}
The test above checks all snapshots after processing finishes, but not when they were emitted.
To check interactive behavior, verify that each input triggers an output before the next input is read.
The [console app](https://github.com/lucproglangcourse/consoleapp-java) and [iterators](https://github.com/lucproglangcourse/iterators-scala) examples illustrate how to set up a mini-framework for testing the interactive correctness of our code.
:::

```{raw:typst}
]
```

The window example used an object-oriented abstraction to separate processing from output. The same distinction between a contract and its implementation helps when we model the data an application works with, rather than the behavior it delegates.

(secdomainmodelsoo)=
## Defining domain models in object-oriented languages

```{index}
single: domain model
single: object-oriented programming; domain modeling
```

In this section, we'll discuss how to use object-oriented language constructs to define a domain model, i.e., a set of domain-specific building blocks for our application, in contrast with general-purpose library classes.

```{index}
single: structural recursion
```

Typical imperative languages provide **addressing** through pointers and references and **aggregation** through structs or records and arrays. A singly linked list node, for instance, aggregates a value and a link to its successor. The successor, when present, is itself a node. This is **structural recursion**: the type is defined in terms of itself, usually in combination with aggregation so that each node has information of its own as well as a link to the rest of the structure.

Object-oriented languages also commonly support **variation**, expressed through tagged unions or multiple implementations of an interface. Consider a mutable set: its interface can specify how to add and remove an element, check membership, test whether the set is empty, and report its size. None of those operations commits the interface to a particular representation. A binary search tree or hash table can be a reasonable implementation, as can a bit vector when the underlying domain is small. An array or linked list is generally less suitable when membership tests are frequent because it may have to scan the elements. The [table of collection implementations](http://docs.oracle.com/javase/tutorial/collections/implementations) gives more examples of how collection interfaces and representations relate.

```{index}
single: genericity
see: generics; genericity
```

**Genericity**, or type parameterization, lets a type take one or more types as parameters. A collection can thus specify its operations independently of its element type. A tree combines genericity with aggregation, structural recursion, and variation: leaf and interior nodes share the same tree type, and all leaf values in a given tree have the same element type.

```{index}
single: algebraic data type
single: enum
see: ADT; algebraic data type
seealso: algebraic data type; structural recursion
```

In Scala, an `enum` can describe an algebraic data type (ADT) with a fixed set of alternatives, each of which can carry its own data. Here `Tree[A]` has two alternatives: a `Leaf` carries a value of type `A`, while a `Node` carries zero or more children of type `Tree[A]`. The `deriving CanEqual` clause asks the compiler to generate evidence used to check equality comparisons involving trees when strict equality checking is enabled.

```scala
enum Tree[A] deriving CanEqual:
  case Leaf[A](val data: A) extends Tree[A]
  case Node[A](val children: Tree[A]*) extends Tree[A]

scala> import Tree.*

scala> Node(Node(Leaf(3), Leaf(4)), Leaf(5))
val res0: Tree[Int] = Node(ArraySeq(Node(ArraySeq(Leaf(3), Leaf(4))), Leaf(5)))
```

In the REPL example, the outer node has two children: an interior node with leaves `3` and `4`, and a leaf with value `5`. Scala infers `Tree[Int]`. The printed `ArraySeq` is how Scala represents the arguments supplied to the repeated parameter `children`; it is not another alternative in the tree model.

Object-oriented designs often combine patterns based on these abstractions to represent both domain structures and their behaviors. The Android example [shapes-android-java](https://github.com/lucoodevcourse/shapes-android-java) uses the Composite pattern so that individual shapes and groups of shapes can be drawn and transformed through the same interface. For arithmetic expression trees, [SimpleExpressions.java](https://github.com/LoyolaChicagoCode/misc-java/blob/master/src/main/java/expressions/SimpleExpressions.java) evaluates the tree directly by recursion, whereas [VisitorExpressions.java](https://github.com/LoyolaChicagoCode/misc-java/blob/master/src/main/java/vexpressions/VisitorExpressions.java) uses Visitor to separate operations such as evaluation and printing from the data structure. [Tree.java](https://github.com/lucoodevcourse/misc-java/tree/master/src/main/java/treesearch/Tree.java) illustrates a different combination: it uses recursion and a type parameter to model a generic binary tree with search.

(object-oriented-scala-as-a-better-java)=
## From familiar object-oriented languages to Scala

```{index}
single: Java; comparison with Scala
```

Some Scala features have close counterparts in Java or Python; others express familiar designs in a different way. Consider `final class SlidingWindow(capacity: Int, output: OutputObserver)`: the parameters appear in the class header and the body uses them directly, without a separate constructor declaration. The class depends on `OutputObserver`, a [trait](https://docs.scala-lang.org/scala3/book/domain-modeling-oop.html) that declares a single method. A Scala trait can act as an interface or, like a restricted abstract class, supply part of an implementation. Unlike a superclass, it can also be combined with other traits, including in layers that build on one another.

```{index}
single: lambda expression
```

In the console example, `window => println(window.mkString(" "))` is a lambda, a function value written without a named class. Scala can use it to implement `OutputObserver` because the trait has just one abstract method. More generally, functions are values in their own right and can be passed to or returned from [higher-order functions](https://docs.scala-lang.org/scala3/book/taste-functions.html). Scala also supports [standalone objects](https://docs.scala-lang.org/scala3/book/taste-objects.html): an `object` declaration names a single instance rather than defining a class for callers to instantiate. Scala's package structure need not mirror its folder hierarchy.

```{index}
single: type hierarchy; Scala
```

Scala's [unified type hierarchy](https://docs.scala-lang.org/scala3/book/first-look-at-types.html) places value types such as `Int` and reference types under a common root. For modeling data, a [tuple](https://docs.scala-lang.org/scala3/book/taste-collections.html#tuples) such as `(3, "words")` groups values by position without naming a new type. A [case class](https://docs.scala-lang.org/scala3/book/taste-modeling.html#case-classes), such as `case class WordCount(word: String, count: Int)`, gives that kind of grouping a name and gives its fields names. An [enum](https://docs.scala-lang.org/scala3/book/taste-modeling.html#enums) instead names a fixed set of alternatives, as `Tree[A]` does with `Leaf` and `Node`. [Pattern matching](https://docs.scala-lang.org/scala3/book/domain-modeling-fp.html#modeling-the-operations) can distinguish those cases and bind their data; for example, `case Tree.Leaf(data) => data` extracts the value from a leaf.

```{index}
single: explicit nulls
single: null safety
single: equality; multiversal
```

Two optional checks help document assumptions about values. With [explicit nulls](https://docs.scala-lang.org/scala3/reference/other-new-features/explicit-nulls.html), a `String` cannot be null, whereas `String | Null` makes that possibility explicit in the type. With strict [multiversal equality](https://docs.scala-lang.org/scala3/book/ca-multiversal-equality.html), the compiler also checks whether the types of two operands may be compared with `==` or `!=`. The tree's `deriving CanEqual` clause supplies evidence for appropriate tree-to-tree comparisons; it does not change how trees are compared at runtime. Scala also supports [higher-kinded types](https://earldouglas.com/posts/higher-kinded.html), an advanced form of genericity that lets us abstract over a type constructor such as `List` rather than a concrete type such as `List[Int]`.

:::{note}
Java 8 introduced lambda expressions, default methods in interfaces, and streams. Java 10 added local type inference with `var`. For data modeling, records arrived in Java 16, sealed classes in Java 17, and pattern matching in `switch` in Java 21.

These additions narrow the gap between Java and Scala, though Scala's trait system, algebraic data types, and advanced type system features remain more expressive.
:::

We will study these features as we encounter them. To compare Scala with the earlier Java examples, start with the shape hierarchy in [shapes-oo-scala](https://github.com/lucproglangcourse/shapes-oo-scala) and the expression examples in [expressions-scala](https://github.com/lucproglangcourse/expressions-scala). For another recursive model, read [orgchart.sc](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchart.sc) alongside [orgchartGeneric.sc](https://github.com/lucproglangcourse/misc-explorations-scala/blob/master/orgchartGeneric.sc) and look for what changes when the model is parameterized. For a comparison focused on behavior rather than data, [iterators-scala](https://github.com/lucproglangcourse/iterators-scala) shows different ways to separate iteration from the code that uses it.

## Modularity and dependency injection

The observer separated window processing from output, and `Tree[A]` separated the common tree type from its concrete cases. We now apply that distinction at the module level: in the process tree example, the application declares what it needs from a tree builder without choosing how the tree is built. The choice is made where the application is assembled, so the same parts can be combined differently for production and testing.

:::{note}
To wrap your head around this section, you may want to start by recalling/reviewing the [stopwatch example](https://github.com/lucoodevcourse/stopwatch-android-java) from COMP 313/413 (intermediate object-oriented programming).
In that app, the model is rather complex and has three or four components that depend on each other.
After creating the instances of those components, you had to connect them to each other using setters.
*Does that ring a bell?*
In this section and the pertinent examples, we are achieving basically the same goal by plugging two or more Scala traits together declaratively.
:::

### Design goals

```{index}
single: modularity
single: object-oriented programming; modularity
single: separation of concerns
single: maintainability; separation of concerns
```

We want code that is easy to test, modular enough to separate concerns, and reusable enough to avoid duplication ("DRY"). One way to manage growing complexity is to separate decisions that can vary independently. Choosing an implementation of an interface, for instance, is a different decision from choosing whether to run the application or test it. If those choices are independent, we can exercise several implementations with the same tests or use the same application logic with several implementations.

Object-oriented languages often use classes and interfaces to express these boundaries. Scala traits can go a step further: they let us define the contracts and compose the reusable parts that depend on them.

### Scala traits

```{index}
single: trait
single: trait; composition
```

Scala traits are *abstract* types that can serve as fully abstract interfaces as well as partially implemented, composable building blocks (mixins).
Unlike Java interfaces (prior to Java 8), Scala traits can have method implementations (and state).
The [Thin Cake idiom](http://www.warski.org/blog/2014/02/using-scala-traits-as-modules-or-the-thin-cake-pattern/) shows how traits can help us achieve our design goals.

:::{note}
**The diamond problem and Scala's linearization**

```{index}
single: diamond problem
single: inheritance; multiple
single: trait; linearization
```

When a class mixes in multiple traits that define the same method, the question arises: which implementation is used? This is the classical *{index}`diamond problem`* of multiple inheritance. Scala resolves it through *C3 linearization*: traits are ordered from right to left in the `extends` clause, with the class itself last. The first definition found in this order wins.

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

The process tree example below is adapted from [processtree-scala](https://github.com/lucproglangcourse/processtree-scala). For related examples, [consoleapp-java-sbt](https://github.com/lucproglangcourse/consoleapp-java-sbt) revisits the console application's test boundary, and [iterators-scala](https://github.com/lucproglangcourse/iterators-scala) shows how the choice of implementation can vary independently of the client.

First, to achieve testability, we can define the desired functionality, such as `common.IO`, as its own trait instead of a concrete class or part of some other trait such as `common.Main`.
Such traits are *providers* of some functionality, while building blocks that use this functionality are *clients*. In the full process tree example, `common.IO` provides I/O behavior to `common.Main` on the production side and to `PrintSpec` on the testing side. Splitting I/O into its own trait lets `PrintSpec` test that behavior without having to run `common.Main`. The listing below leaves out that I/O layer so we can focus on how the tree builder is supplied.

To avoid duplicating application or test code for each builder, we separate three roles. The *contract*, `TreeBuilder`, declares the operation clients need. A *provider* such as `MutableTreeBuilder` or `FoldTreeBuilder` implements it. A *client*, such as the main application or `TreeBuilderSpec`, uses the operation without choosing its implementation.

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

```{index}
single: dependency injection
see: DI; dependency injection
seealso: dependency injection; dependency inversion
```

In the presence of modularity, [dependency injection](https://en.wikipedia.org/wiki/Dependency_injection) (DI) is a technique for supplying a dependency to a client from outside, thereby relieving the client from the responsibility of "finding" its dependency, i.e., performing *dependency lookup*.
In response to the popularity of dependency injection, numerous DI frameworks, such as Spring and Guice, have arisen.

```{index}
single: Thin Cake idiom
single: dependency injection; trait-based
single: testability; dependency injection
```

The Thin Cake idiom provides basic DI in Scala without the need for a DI framework.
The following standalone Scala 3 example keeps the roles in the figure but reduces the domain to a root process and its immediate children. This lets us trace the wiring without having to follow the full tree-building algorithm.

```scala
package common:
  /** A root process and its immediate children, in input order. */
  final case class ProcessTree(root: String, children: Vector[String])

  /** Shared contract for building a process tree. */
  trait TreeBuilder:
    /** Builds a root with one child per input element, preserving order. */
    def buildTree(root: String, children: List[String]): ProcessTree

  /** Application behavior that leaves the choice of builder open. */
  trait Main extends TreeBuilder:
    /** Builds and prints a small example using the supplied builder. */
    def run(): Unit =
      println(buildTree("init", List("shell", "editor")))

package fold:
  import common.{ProcessTree, TreeBuilder}

  /** Provider that accumulates children without mutating the input. */
  trait FoldTreeBuilder extends TreeBuilder:
    /** Appends each child to an immutable vector in input order. */
    override def buildTree(root: String, children: List[String]): ProcessTree =
      val ordered = children.foldLeft(Vector.empty[String])((acc, child) => acc :+ child)
      ProcessTree(root, ordered)

  /** Production entry point that selects the fold-based provider. */
  object Main extends common.Main, FoldTreeBuilder:
    /** Runs the example with the traits wired together. */
    def main(args: Array[String]): Unit = run()
```

Read the listing from the contract to the entry point. By extending `TreeBuilder`, `common.Main` can call `buildTree`, but it leaves that method abstract and cannot be instantiated on its own. `FoldTreeBuilder` supplies the method: its `foldLeft` starts with an empty vector and appends each child in turn. The injection occurs in `fold.Main`, where mixing the two traits together gives `run` a concrete `buildTree` to call. Running `fold.Main` prints `ProcessTree(init,Vector(shell, editor))`.

### The Dependency Inversion Principle

```{index}
single: dependency inversion
single: SOLID principles; dependency inversion
```

The [Dependency Inversion Principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle) (DIP), one of the SOLID design principles, states:

:::{note}
- High-level modules should not import anything from low-level modules. Both should depend on abstractions (e.g., interfaces/traits).
- Abstractions should not depend on details. Details (concrete implementations) should depend on abstractions.
:::

In the process tree example, `common.Main` coordinates the application, while `TreeBuilderSpec` coordinates the tests. These high-level clients depend on the `TreeBuilder` contract. Low-level providers such as `MutableTreeBuilder` and `FoldTreeBuilder` depend on the same contract in order to implement it. The clients need not import either provider or know *how* it builds a tree. The iterators example applies the same separation to iteration behavior.

Rather than thinking in a strict binary high/low-level classification, it can be more illuminating to arrange the building blocks along a *continuum* from high-level (closer to application intent) to low-level (closer to implementation mechanics):

```
fold.Main / mutable.Main             ← concrete mains (highest level, wires all)
common.Main                          ← application behavior (high-level client)
TreeBuilder                          ← abstraction / contract
FoldTreeBuilder / MutableTreeBuilder ← concrete details (low-level providers)
```

The key insight: `common.Main` depends only on the *abstraction* `TreeBuilder`, not on any concrete implementation.
In the listing, `fold.Main` is the only place where the client and the fold-based provider are connected.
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
2. **Add edge-case MUnit tests.** Write MUnit tests for `SlidingWindow` covering empty input, `capacity = 1`, duplicate words, and invalid capacities (`0` and `-1`), verifying exact compliance with the {ref}`shared sliding-window specification <sliding-window-specification>`.
3. **Trace trait linearization.** Given `class D extends A, B, C` where `B` and `C` both override `greet` from `A`, predict the output of `D().greet()` if you reorder the mixin list to `class D extends A, C, B`. Verify your prediction in Scala 3.9.0.
4. **Apply Dependency Inversion.** Sketch how you would swap `MutableTreeBuilder` for a fake `TreeBuilder` in a unit test of `common.Main` without modifying `common.Main`. Which module depends on which abstraction?

## Where we go next

The object-oriented paradigm extends the imperative model by organizing code around objects—bundles of state and behavior—that communicate through method invocation. Encapsulation, traits, polymorphism, and principles such as Dependency Inversion and the Thin Cake idiom enable modular, testable designs.

Look back at our testable `SlidingWindow` design from earlier in this chapter: we successfully separated the processing logic from its input and output mechanisms, yet the implementation still relies on mutable queue state and testing still requires an observer that records successive results. Could we instead express the computation directly as a transformation from a sequence of input words to a sequence of output windows? That question leads into [the functional chapter](40-functional.md), where we revisit the {ref}`sliding-window case study <functional-sliding-window>` using immutable state transitions, higher-order functions, and algebraic data types.

## Further reading

- **Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (Addison-Wesley, 1994).** The canonical catalog of OO design patterns.
- **Robert C. Martin, *Clean Architecture* (Prentice Hall, 2017).** Design principles, including SOLID and Dependency Inversion, applied to system-level architecture.
- **Martin Odersky, Lex Spoon, and Bill Venners, *Programming in Scala* (5th ed., Artima, 2021).** Authoritative Scala reference covering classes, traits, and the object model.
- **[Scala 3 Book](https://docs.scala-lang.org/scala3/book/).** Language reference for the traits, enums, and domain-modeling features used in this chapter.
- **Wikipedia, [SOLID](https://en.wikipedia.org/wiki/SOLID) and [Dependency injection](https://en.wikipedia.org/wiki/Dependency_injection).** Accessible overviews of key OO design principles.

# Program Representation and Interpretation

In this chapter, we discuss how we can represent and ultimately execute or interpret programs in a particular language.
To this end, we need to talk about the toolchain required to do so, as well as techniques for defining the meaning (semantics) of programs in our language.

## Programming language toolchains

We will start with an overview of the phases of programming language [compilation](https://en.wikipedia.org/wiki/Compiler)/[interpretation](<https://en.wikipedia.org/wiki/Interpreter_(computing)>) toolchain:

- source code (string stored in file)
- *lexical analysis*
- sequence of tokens
- *syntax analysis (parsing)*
- abstract syntax tree \<- interface between front end and back end
- *static checks*
- *optimization*
- transformed abstract syntax tree
- *code generation*
- machine code or byte code
- *execution* on physical hardware, virtual hardware, or virtual machine
- alternative: *direct interpretation of abstract syntax trees*

Reference: [Mogensen](http://hjemmesider.diku.dk/~torbenm/Basics/)

### Cross-compilation

Cross-compilation is a useful technique when the target environment does not provide sufficient computational resources to compile software in the target environment itself.
Common examples include mobile phones and other embedded devices.
For example, one usually develops Android apps on a development machine, tests them on an Android virtual device (emulator), and deploys them to an actual phone or tablet.

The following example shows cross-compilation of a small C program on a development machine and execution in the target environment.

1. First, we compile the source on our development machine, in this case, a hosted Linux VM using the [OpenWrt](http://openwrt.org) embedded Linux toolchain:

   ```
   [laufer@boole:~/Work/hello] 130 $ cat hello.c
   main() {
     puts("hello ETL!");
   }
   [laufer@boole:~/Work/hello] $ ~/Work/OpenWrt-SDK-15.05.1-ramips-rt305x_gcc-4.8-linaro_uClibc-0.9.33.2.Linux-x86_64/staging_dir/toolchain-mipsel_24kec+dsp_gcc-4.8-linaro_uClibc-0.9.33.2/bin/mipsel-openwrt-linux-uclibc-gcc hello.c
   ```

2. Now we deploy the resulting executable to the target environment using, say, `scp`.

3. Finally, we run this executable natively on a MIPS-based embedded Linux device sold as a "portable travel router":

   ```
   root@ExPodNano:~# ldd ./a.out
   libgcc_s.so.1 => /lib/libgcc_s.so.1 (0x770d5000)
   libc.so.0 => /lib/libc.so.0 (0x77069000)
   ld-uClibc.so.0 => /lib/ld-uClibc.so.0 (0x770f9000)
   root@ExPodNano:~# ./a.out
   hello ETL!
   ```

## Compiler front-end concepts and techniques

In this section, we will discuss the key front-end stages, lexical analysis and syntax analysis, and related concepts and techniques.

### Lexical analysis

- regular expressions, NFA, DFA (Mogensen ch. 2)
- [regular expressions](https://learning.oreilly.com/library/view/an-introduction-to/9781492082569)
- [regular expressions in Java](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/regex/Pattern.html)

### Syntax analysis

- context-free grammars, EBNF, parsing (Mogensen ch. 3)
- [parser generator](https://en.wikipedia.org/wiki/Compiler-compiler)
- [JavaCC](https://javacc.github.io/javacc/)
- [scala-bison](https://github.com/djspiewak/scala-bison)

### Alternative front-end approaches

- [parser combinators](https://en.wikipedia.org/wiki/Parser_combinator)

- Scala parser combinators

  - [Horstmann ch. 20](https://learning.oreilly.com/library/view/scala-for-the/9780134540627/ch20.html)
  - [Odersky et al. ch. 33](https://learning.oreilly.com/library/view/programming-in-scala/9780981531687/combinator-parsing.html)
  - [API documentation](https://scala.github.io/scala-parser-combinators/api/latest/)
  - [Getting-started guide](https://github.com/scala/scala-parser-combinators/blob/main/docs/Getting_Started.md)
  - [simple expression combinator parser example](https://github.com/lucproglangcourse/expressions-scala/blob/master/src/main/scala/CombinatorParser.scala)

- [parsing expression grammars](https://en.wikipedia.org/wiki/Parsing_expression_grammar)

- [From EBNF to PEG](http://ceur-ws.org/Vol-928/0324.pdf)

- Parboiled 2 PEG library

  - [parboiled2 documentation](https://github.com/sirthias/parboiled2)
  - [parboiled2 JSON parser example](https://github.com/sirthias/parboiled2/blob/master/examples/src/main/scala/org/parboiled2/examples/JsonParser.scala)

## Programming language semantics

Semantics, a formalization of the *meaning* of programs in a particular language, includes *static* and *dynamic* semantics.

- [static semantics](https://en.wikipedia.org/wiki/Programming_language#Semantics) (compile-time)

  - flow analysis
  - typing

- [dynamic semantics](https://en.wikipedia.org/wiki/Semantics_of_programming_languages) (run-time)

  - denotational
  - operational, e.g. our interpreters
  - axiomatic

The Interpreter pattern is related to the discussion of dynamic semantics.

- <http://c2.com/cgi/wiki?InterpreterPattern>
- <https://en.wikipedia.org/wiki/Interpreter_pattern>

## Case study: a simple imperative language

In this section, we discuss the design of an interpreter and programming environment for a simple imperative language.

- [Java implementation](https://github.com/LoyolaChicagoCode/misc-java/blob/master/src/main/java/imperative/SimpleImperative.java)
- [Scala implementation](https://github.com/lucproglangcourse/misc-scala/blob/master/src/main/scala/imperative/)

The accompanying lecture is available as a set of screencasts:

- [foundations](https://youtu.be/-bDcsvlY5oA)
- [implementation](https://youtu.be/mj-tq_kdeF)

### Objectives

We are leading toward building an interpreter for a language resembling JavaScript with object-like features. We are doing this with two aims in mind:

- To understand an object-oriented programming language from the "inside".
- To understand better the object-oriented and functional design patterns that we have learned by using them in the context of a small but somewhat sophisticated program.

### Syntax

Our language has the following features:

Integer expressions given by the BNF grammar:

```
e ::= variable
  |   const
  |   e1 + e2
  |   e1 - e2
```

Statements given by the BNF grammar:

```
S ::= x = e
  |   S1 ; S2
  |   while (e) S
```

In the context of the lectures so far, we have made the following changes. We have added variables to expressions, thus we can handle cases like `x + 3`, whereas earlier we could only write expressions such as `4 + 3`. We have also introduced the assignment statement as a way to change the contents of a variable. In addition, we allow statements to be put in sequence. We also permit simple while expressions, where the guard is an expression and the loop body is executed while the guard expression evaluates to a non-zero integer value.

### Structured operational semantics (SOS)

We first formalize the intuitive execution semantics of the toy language. The point of doing this is to present the basic ideas in the interpreter without getting tied up in the programming details of the interpreter. In any case, these details are presented later in this lecture. Since our toy language has variables, we need to keep track of the state of variables. We view variables as objects with two capabilities:

:::{note}
We write *M* for the *memory store* (also called *state* or *store*), a map from identifiers to variable objects. We use this term consistently throughout the chapter.
:::

- `v.get` returns the current value of the variable (written `v.get()` in the rule slides below)
- `v.set(i: Int)` changes the current value of the variable to `i` (written `v.set(r)` in the rule slides)

We think of the state of the program (memory store), which we write `M`, as a map that associates identifiers with variable objects.

The rules for evaluating expressions are quite simple.

- Evaluating constant `c`. Every constant evaluates to itself.
- Evaluating a variable whose name is `x`: Retrieve the variable object (say `v`) associated with `x` from the memory store `M`, by using `M(x)`. The required result is computed by invoking `v.get()`.
- Evaluating `e1 + e2`: Evaluate `e1` first, say to yield value `r1`. Evaluate `e2` next, say to yield value `r2`. The required result is the numeric value `r1 + r2`.
- Evaluating `e1 - e2`: Evaluate `e1` first, say to yield value `r1`. Evaluate `e2` next, say to yield value `r2`. The required result is the numeric value `r1 - r2`.

The evaluation rules are written out precisely in the following picture.

```{image} images/evaluation.png
```

The rules for executing statements is as follows. In contrast to expression evaluation, statement execution does not yield a result. The primary consequence of executing a statement is the side effect on the store, ie. changes in the values of variables.

- Executing an assignment statement: Consider the assignment statement `x = e`. Here `e` is an expression. The steps are as follows: First, evaluate the expression `e` to yield a result, say `r`. Next, retrieve the variable object (say `v`) associated with `x` from the memory store `M`, by using `M(x)`. Perform `v.set(r)` to change the value of the variable object.
- Executing a sequence of statements `S1; S2`: Execute `S1` first. When that terminates, execute `S2`.
- Executing `while (e) do S`: Evaluate the condition `e` to yield a result `r`. If `r` is zero, the execution terminates. Otherwise, execute `S` and repeat the process.

The execution rules are given in the following pictures:

```{image} images/execution1.png
```

```{image} images/execution2.png
```

Note that the connection between the various statements is that they share a single store, ie. in the sequence of statements `x = 2; y = x + 1`, the second reference to `x` reflects the effect of the first assignment because of the (shared) store between the two assignment statements.

### The interpreter program

The operational semantics rules above translate almost line-for-line into a Scala 3.9.0 LTS interpreter using algebraic data types (`enum`) and structural recursion. Keeping `Cell` as a mutable variable object preserves the distinction between a variable's *identity* (the cell stored in `M`) and its current *value*:

```scala
/** Integer expressions in the simple imperative language. */
enum Expr:
  case Const(value: Int)
  case Var(name: String)
  case Plus(left: Expr, right: Expr)
  case Minus(left: Expr, right: Expr)

/** Statements in the simple imperative language. */
enum Stmt:
  case Assign(name: String, expr: Expr)
  case Seq(first: Stmt, second: Stmt)
  case While(guard: Expr, body: Stmt)

/** Mutable variable cell separating variable identity from its value. */
final class Cell(private var value: Int):
  /** Returns the current value held by this variable cell. */
  def get: Int = value
  /** Replaces the current value held by this variable cell. */
  def set(next: Int): Unit = value = next

type Store = Map[String, Cell]

/** Evaluates an expression in the given store (big-step evaluation rules). */
def eval(expr: Expr, store: Store): Int = expr match
  case Expr.Const(c)      => c
  case Expr.Var(x)        => store(x).get
  case Expr.Plus(e1, e2)  => eval(e1, store) + eval(e2, store)
  case Expr.Minus(e1, e2) => eval(e1, store) - eval(e2, store)

/** Executes a statement, updating cells in the shared store. */
def exec(stmt: Stmt, store: Store): Unit = stmt match
  case Stmt.Assign(x, e) =>
    val r = eval(e, store)
    store(x).set(r)
  case Stmt.Seq(s1, s2) =>
    exec(s1, store)
    exec(s2, store)
  case Stmt.While(e, body) =>
    if eval(e, store) != 0 then
      exec(body, store)
      exec(stmt, store)
```

Tracing the assignment sequence `x = 2; y = x + 1` through a shared store:

```scala
import Expr.*, Stmt.*

val store: Store = Map("x" -> Cell(0), "y" -> Cell(0))
val program = Seq(
  Assign("x", Const(2)),
  Assign("y", Plus(Var("x"), Const(1)))
)
exec(program, store)
assert(store("x").get == 2 && store("y").get == 3)
```

Notice how each `case` in `eval` and `exec` corresponds directly to one inference rule in the slides above. As in chapter [](40-functional.md), we could also formulate a purely functional store (`Map[String, Int]`) where `exec` returns an updated `Store` rather than mutating `Cell` instances in place.

The full project implementation is available in the [misc-scala imperative interpreter](https://github.com/lucproglangcourse/misc-scala/tree/master/src/main/scala/imperative) repository.
A companion version based on F-algebras with explicit runtime error handling is available in [simpleimperative-algebraic-scala](https://github.com/lucproglangcourse/simpleimperative-algebraic-scala).

## Case study: a simple imperative language with records

In this section, we discuss the design of an interpreter and programming environment for a simple imperative language with records (like classes with public fields and without methods).

### Objectives

We are leading toward building an interpreter for a language resembling JavaScript with object-like features. We are doing this with two aims in mind:

- To understand an object-oriented programming language from the "inside".
- To understand better the object-oriented and functional design patterns that we have learned by using them in the context of a small but somewhat sophisticated program.

We now consider the changes that arise from the addition of records. Thus, we permit:

- declaration of record types
- creation of new records of a given record type
- selection of record fields
- use of records on the left and right hand side of expressions

### Syntax

Our language has the following features:

The syntactic features of our language are captured by the following grammar. For motivation, the sort of program that we are interested is exemplified by:

```
StudentCourseRecord = record
    int firstExamScore;
    int secondExamScore;
    int totalScore;
end;

StudentSemRecord = record
    StudentCourseRecord course1;
    StudentCourseRecord course2;
end;

StudentSemRecord r = new StudentSemRecord();
r.course1 = new StudentCourseRecord();
r.course1.firstExamScore = 25;
r.course1.secondExamScore = 35;
r.course1.totalScore = r.course1.firstExamScore + r.course1.secondExamScore;

r.course2 = r.course1;
```

In the C language, such things are known as structs. In familiar object-oriented terminology, we can think about them in this way:

- record types are classes whose only members are public member variables
- records are objects
- fields are public member variables

The record type definitions in the previous example would look as follows in Java, and the rest of program would look the same:

```
class StudentCourseRecord {
    public int firstExamScore;
    public int secondExamScore;
    public int totalScore;
}

class StudentSemRecord {
    public StudentCourseRecord course1;
    public StudentCourseRecord course2;
}
```

Formally, we proceed via the following BNF grammars. To simplify life for us, we will ignore type information. In this BNF grammar, we are a little bit more careful to separate L(eft) values and R(ight) values. L-values are those that can appear on the left hand side of an assignment statement, and R-values are those that appear on the right hand side of an assignment.

Record definitions are given by the BNF grammar:

```
Defn ::= record
             FieldList
         end


FieldList ::= fieldName, FieldList
          | fieldName
```

L-values (fields selected from records, as well as variables) are given by the BNF grammar:

```
Lval ::= e.fieldName
     | variable
```

Expressions (R-values) are given by the BNF grammar:

```
e   ::=     new C
    |       Lval
    |       const
    |       e1 + e2
    |       e1 - e2
```

Statements are given by the BNF grammar:

```
S   ::=     Lval = e
    |       S1; S2
    |       while (e) do S
```

We first formalize the intuitive execution semantics of the toy language. As before, the point of doing this is to present the basic ideas in the interpreter without getting tied up in the programming details of the interpreter. In any case, these details are presented later in this lecture. In particular, in this initial first cut, we will begin by ignoring declarations. Also, in this new presentation, we extend the memory store to map identifiers not only to integer variable objects but also to record objects, each of which maps field names to their corresponding variable objects.

Recall that we viewed variables as objects with two capabilities:

- `get` returns the current value of the variable
- `set(x: Int)` changes the current value of the variable to `x`

Records are thought of in a similar light.

```{image} images/records1.png
```

As before, we think of the state of the program, which we write S, as a map that associates identifiers with variable objects. Furthermore, as before, we distinguish evaluation and execution. In evaluation, there are two subcases, evaluating to an L-value and evaluating to an R-value.

```{image} images/records2.png
```

There are two ways of having L-values. One is via variables and the second is via field selection.

- The L-value associated with a variable name is the associated variable object.
- The L-value associated with a selection e.f is obtained by first evaluating the expression e to an R-value, say r. Next, lookup on the record r with field name f is used to get the desired L-value.

These evaluation rules are written out precisely in the following picture.

```{image} images/records3.png
```

Our earlier rules for evaluating R-values are presented again below.

- Evaluating an L-value. In our setup, every L-value (say l) is a variable object that is obtained from the store M. Execute l.get() to compute the return value. This rule subsumes the earlier case for variables.
- Evaluating e1 + e2: Evaluate e1 first, say to yield value v1. Evaluate e2 next, say to yield value v2. The required result is v1 + v2.
- Evaluating e1 - e2: Evaluate e1 first, say to yield value v1. Evaluate e2 next, say to yield value v2. The required result is v1 - v2.
- Evaluating constant c. Every constant evaluates to itself.

```{image} images/records4.png
```

The rules for executing statements are as follows. They are similar to the ones seen before. The primary consequence of executing a statement still is the side effect on the store, ie. changes in the values of variables.

- Executing an assignment statement L = e. Here L is an L-valued expression and e is an R-valued expression. The steps are as follows. First, evaluate the expression L to yield an L-value, say l. Next, evaluate the expression e to yield an R-value, say v. Next, use l.set(v) to change the value of the variable object.
- Executing a sequence of statements "S1; S2" and a "while" loop are as before.

The execution rules are given in the following pictures:

```{image} images/records5.png
```

### Implementation

The complete source code for the simple imperative language with records is available in the [misc-scala records interpreter](https://github.com/lucproglangcourse/misc-scala/tree/master/src/main/scala/records) repository.

## Type systems

Type systems are an important aspect of programming languages. We identify four largely orthogonal dimensions in the type system design space:

| Dimension | Core question |
|---|---|
| Static vs. dynamic | When are type constraints checked? |
| Strong vs. weak (type safety & coercion) | Which operations and implicit conversions are permitted? |
| Explicit vs. inferred | How much type information must the programmer write? |
| Nominal vs. structural | How is type compatibility determined? |

The diagram below sketches how representative languages sit along the *static/dynamic* and informal *strong/weak* axes, and highlights *type inference* within the static/strong quadrant:

```text
             ^  weaker (more implicit coercions / unchecked casts)
             |
   weak      |  (1a) C, C++            |  (2a) Perl, PHP, Lua,
             |                         |       JavaScript
             +-------------------------+---------------------------+
             |  (1b) Explicitly typed: |  (2b) Erlang, Groovy,     |
             |       C#, Java          |       Ruby, Python,       |
   strong    |     - - - - - - - - - - |       Prolog              |
             |  (3)  Type inference:   |                           |
             |       F#, Scala,        |                           |
             |       Haskell, Go,      |                           |
             |       Rust, Swift       |                           |
             +-------------------------+---------------------------+-->
                      static                      dynamic
```

*Note:* "Strong" versus "weak" typing is an informal continuum rather than a strict binary; languages also evolve over time (for example, modern Java and C# support local type inference, and Python supports optional static type annotations).

Additional information is available in these references:

- [design space and tradeoffs](https://en.wikipedia.org/wiki/Type_system)
- [representative examples](https://en.wikipedia.org/wiki/Comparison_of_type_systems)
- [comprehensive list](https://en.wikipedia.org/wiki/Comparison_of_programming_languages_by_type_system)
- [presentation slides 10-29](<http://klaeufer.github.io/luc-amc.html#(10)>)
- [performance implications/shootout](https://benchmarksgame-team.pages.debian.net/benchmarksgame/which-programs-are-fastest.html)

**Cardelli/Wegner polymorphism taxonomy**

Cardelli and Wegner (1985) identified four fundamental kinds of polymorphism:

```{list-table}
:header-rows: 1

* - Kind
  - Description
  - Example
* - Parametric
  - A single function works for all types (type variable)
  - Java generics: `List<T>`; Scala: `def id[A](x: A): A = x`
* - Inclusion (subtype)
  - A function works for a type and all its subtypes
  - Java/Scala method override and dynamic dispatch
* - Overloading (ad hoc)
  - Different functions share a name, resolved by argument types
  - Scala `+` on `Int` vs. `String`
* - Coercion
  - An argument is implicitly converted to the expected type
  - Scala implicit conversions; Java widening conversions (`int` $\rightarrow$ `double`)
```

These four kinds are largely orthogonal and can combine. For example, Scala's typeclass pattern achieves parametric polymorphism (via type parameters) combined with ad-hoc polymorphism (via given instances).

## Domain-specific languages

Domain-specific languages are special-purpose languages for solving problems in particular domains.
We identify two primary design dimensions—*domain* (business vs. technical) and *implementation* (internal/embedded vs. external):

```text
                    +--> business  (e.g., payroll, shapes)
  Domain -----------+
                    +--> technical (e.g., build tools: make, sbt;
                                    parser generators: parboiled)

                    +--> internal (embedded)
                    |      used directly within a host language
  Implementation ---+
                    +--> external
                           separate source syntax; requires a tool
                           to generate code or interpret the DSL
```

In addition, there is a continuum between ordinary APIs and internal DSLs:

```text
     API -------------------> "fluent" API -------------------> (internal) DSL
      |                            |
      v                            v
  e.g., Java / Scala        e.g., test matchers,
  collections               mocking frameworks
```

Additional information is available in these references:

- <http://c2.com/cgi/wiki?DomainSpecificLanguage>
- <https://martinfowler.com/bliki/FluentInterface.html>
- <https://martinfowler.com/bliki/DomainSpecificLanguage.html>
- <https://martinfowler.com/books/dsl.html>
- <https://en.wikipedia.org/wiki/Domain-specific_language>
- [SE Radio episode 182](http://feedproxy.google.com/~r/se-radio/~3/2VCOnKZ97MU/)

## Practice

1. **Extend the SOS interpreter.** Add a `Times(left: Expr, right: Expr)` case to `Expr` and an `If(guard: Expr, thenBranch: Stmt, elseBranch: Stmt)` case to `Stmt`. Write the corresponding SOS inference rules and extend `eval` and `exec` in Scala 3.9.0.
2. **Switch to an immutable store.** Rewrite `eval` and `exec` using `type Store = Map[String, Int]` where `exec(stmt: Stmt, store: Store): Store` returns an updated map instead of mutating `Cell` objects. What becomes harder when you later add aliased records?
3. **Classify a language across four type dimensions.** Pick a language you have used (such as Python, TypeScript, Rust, or Go) and place it on all four dimensions—static/dynamic, strong/weak, explicit/inferred, and nominal/structural—giving one concrete code snippet to justify each placement.
4. **Distinguish API from internal DSL.** Compare a standard collection API call with an internal DSL (such as Scala test matchers or an sbt build definition) and identify which host-language features make the DSL read like domain notation.

## Where we go next

This chapter connects programming paradigms to the mechanisms that make programs executable and meaningful: lexers, parsers, abstract syntax trees, structured operational semantics (SOS), type systems, and domain-specific languages. Translating big-step SOS rules directly into a Scala 3.9.0 LTS interpreter demonstrates how algebraic data types and structural recursion implement formal semantics.

So far, every program we have formalized has executed one step at a time in a single sequential thread. In chapter [](60-concurrency.md), we lift that assumption and examine what happens when multiple activities interleave over shared state—or avoid sharing state altogether through immutability, bounded queues, and futures.

## Further reading

- **Alfred V. Aho, Monica S. Lam, Ravi Sethi, and Jeffrey D. Ullman, *Compilers: Principles, Techniques, and Tools* (2nd ed., Addison-Wesley, 2006).** The authoritative reference on lexing, parsing, semantic analysis, and code generation.
- **Benjamin C. Pierce, *Types and Programming Languages* (MIT Press, 2002).** Comprehensive treatment of type theory, operational semantics, and type safety.
- **Glynn Winskel, *The Formal Semantics of Programming Languages* (MIT Press, 1993).** Rigorous introduction to operational, denotational, and axiomatic semantics.
- **Terence Parr, *The Definitive ANTLR 4 Reference* (Pragmatic Bookshelf, 2013).** Practical guide to grammar design and parser generation with ANTLR.
- **Martin Fowler, *Domain-Specific Languages* (Addison-Wesley, 2010).** Comprehensive guide to internal and external DSL design patterns.

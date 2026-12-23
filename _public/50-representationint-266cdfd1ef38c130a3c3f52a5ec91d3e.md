# Program Representation and Interpretation

In this chapter, we discuss how we can represent and ultimately execute or interpret programs in a particular language.
To this end, we need to talk about the toolchain required to do so, as well as techniques for defining the meaning (semantics) of programs in our language.

:::{note} NFR Design Forces
- **Testability:** Can we test evaluation directly on an AST, apart from parsing?
- **Reliability:** Which mistakes can the host language reject, and which must we check in the interpreted program?
- **Maintainability:** What must change together when the language gains a new construct?
- **Constant-space scalability:** What governs AST size, evaluation depth, and the size of the store?
:::

## Programming language toolchains

```{index}
single: programming language toolchain
single: ! abstract syntax tree
single: ! compiler
single: compilation
single: ! interpreter
single: interpretation
see: AST; abstract syntax tree
seealso: abstract syntax tree; interpreter
seealso: compiler; interpreter
seealso: interpreter; structured operational semantics
```

Turning human-readable source text into executing behavior requires a pipeline of transformations—either a [compiler](https://en.wikipedia.org/wiki/Compiler) (translating ahead of time to machine code or bytecode) or an [interpreter](https://en.wikipedia.org/wiki/Interpreter_(computing)) (evaluating the structured representation directly). The **abstract syntax tree (AST)** serves as the clean architectural boundary between the *front end* (understanding source syntax) and the *back end* (analyzing, optimizing, and executing the program):

```text
  source text
       |
       v
  [ Lexer ] ----------> token stream
                             |
       +---------------------+
       | 
       v
  [ Parser ] ---------> Abstract Syntax Tree (AST)  <-- front/back boundary
                             |
               +-------------+-------------+
               |                           |
               v                           v
      [ Direct Interpreter ]      [ Static Checks ]
                                           |
                                           v
                                  [ Optimizer ] ---> transformed AST
                                           |
                                           v
                                  [ Code Generator ] ---> machine / bytecode
                                           |
                                           v
                                  [ Execution (CPU / VM) ]
```

For a systematic textbook treatment of each stage, see Torben Mogensen's [Introduction to Compiler Design](http://hjemmesider.diku.dk/~torbenm/Basics/).

### Cross-compilation

```{index}
single: ! cross-compilation
```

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
   [laufer@boole:~/Work/hello] $ sdk=~/Work/OpenWrt-SDK-15.05.1-ramips-rt305x_
   sdk+=gcc-4.8-linaro_uClibc-0.9.33.2.Linux-x86_64
   toolchain=toolchain-mipsel_24kec+dsp_gcc-4.8-linaro_uClibc-0.9.33.2
   "$sdk/staging_dir/$toolchain/bin/mipsel-openwrt-linux-uclibc-gcc" hello.c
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

```{index}
single: compiler; front end
```

The compiler front end transforms raw character streams into structured abstract syntax trees in two cooperating stages: *lexical analysis* and *syntax analysis*.

### Lexical analysis

```{index}
single: ! lexer
single: lexical analysis
single: token; lexical analysis
see: scanner; lexer
seealso: lexical analysis; syntax analysis
```

A *lexer* (or scanner) groups raw characters into meaningful *tokens* (identifiers, integer literals, keywords, operators) while discarding whitespace and comments. Token patterns are formally specified with *regular expressions* and compiled into finite automata—first a nondeterministic finite automaton (NFA) and then a deterministic finite automaton (DFA) for linear-time scanning (see Mogensen, ch. 2; [An Introduction to Regular Expressions](https://learning.oreilly.com/library/view/an-introduction-to/9781492082569); and the JVM [`java.util.regex.Pattern` API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/regex/Pattern.html), which Scala's `.r` string helper builds on).

### Syntax analysis

```{index}
single: ! parser
single: syntax analysis
single: context-free grammar
seealso: parser; abstract syntax tree
```

A *parser* checks whether the token stream obeys the language's *context-free grammar* (typically written in BNF or Extended BNF) and constructs the corresponding AST (Mogensen, ch. 3). Historically, teams have often generated parsers from external grammar files using [parser generators](https://en.wikipedia.org/wiki/Compiler-compiler) such as ANTLR, [JavaCC](https://javacc.github.io/javacc/), or [scala-bison](https://github.com/djspiewak/scala-bison).

### Alternative front-end approaches

```{index}
single: ! parser combinator
single: ! parsing expression grammar
see: PEG; parsing expression grammar
```

In functional and multiparadigm languages like Scala, parsers can also be written directly inside the host language as composable libraries—avoiding a separate code-generation step:

- **[Parser combinators](https://en.wikipedia.org/wiki/Parser_combinator):** Small parsers for tokens and expressions are combined using higher-order functions (sequencing, alternation, repetition). For Scala's library, see the [Scala Parser Combinators getting-started guide](https://github.com/scala/scala-parser-combinators/blob/main/docs/Getting_Started.md), its [API documentation](https://scala.github.io/scala-parser-combinators/api/latest/), [Horstmann ch. 20](https://learning.oreilly.com/library/view/scala-for-the/9780134540627/ch20.html), [Odersky et al. ch. 33](https://learning.oreilly.com/library/view/programming-in-scala/9780981531687/combinator-parsing.html), and our companion [simple expression combinator parser](https://github.com/lucproglangcourse/expressions-scala/blob/master/src/main/scala/CombinatorParser.scala).
- **[Parsing expression grammars (PEGs)](https://en.wikipedia.org/wiki/Parsing_expression_grammar):** PEGs replace ambiguous unordered choice with prioritized ordered choice, eliminating shift/reduce ambiguity (see [From EBNF to PEG](http://ceur-ws.org/Vol-928/0324.pdf)). In Scala, [parboiled2](https://github.com/sirthias/parboiled2) compiles PEG rules written in Scala into fast parsers (see its [JSON parser example](https://github.com/sirthias/parboiled2/blob/master/examples/src/main/scala/org/parboiled2/examples/JsonParser.scala)).

## Programming language semantics

```{index}
single: ! semantics
single: syntax
single: static semantics
single: dynamic semantics
single: denotational semantics
single: axiomatic semantics
single: semantics; static
single: semantics; dynamic
single: semantics; denotational
single: semantics; axiomatic
seealso: semantics; syntax
seealso: dynamic semantics; operational semantics
seealso: axiomatic semantics; operational semantics
```

Syntax tells us which programs are well-formed; *semantics* formalizes what those programs *mean*. Semantics is divided into two complementary layers:

- **[Static semantics](https://en.wikipedia.org/wiki/Programming_language#Semantics) (compile-time):** Rules checked before execution, including *type checking* (ensuring operations receive compatible operands) and *dataflow/control-flow analysis* (detecting uninitialized variables, unreachable code, or null-safety violations).
- **[Dynamic semantics](https://en.wikipedia.org/wiki/Semantics_of_programming_languages) (run-time):** Rules describing what happens when a program runs. Three classical frameworks exist: *operational semantics* (defining execution via state transitions—the approach behind our interpreters), *denotational semantics* (mapping programs to mathematical functions), and *axiomatic semantics* (specifying pre- and postconditions via Hoare logic).

```{index}
single: design pattern; Interpreter
```

In object-oriented design, implementing dynamic semantics directly over an AST corresponds to the [Interpreter pattern](https://en.wikipedia.org/wiki/Interpreter_pattern) (see also the [C2 wiki discussion](http://c2.com/cgi/wiki?InterpreterPattern)).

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

```{index}
single: Backus–Naur form
see: BNF; Backus–Naur form
```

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

(simple-imperative-sos)=
### Structured operational semantics (SOS)

```{index}
single: ! structured operational semantics
single: operational semantics
single: semantics; operational
see: SOS; structured operational semantics
seealso: structured operational semantics; inference rule
seealso: operational semantics; memory store
```

We first formalize the intuitive execution semantics of the toy language. The point of doing this is to present the basic ideas in the interpreter without getting tied up in the programming details of the interpreter. In any case, these details are presented later in this lecture. Since our toy language has variables, we need to keep track of the state of variables. We view variables as objects with two capabilities:

:::{note}
We write *M* for the *memory store* (also called *state* or *store*), a map from identifiers to variable objects. We use this term consistently throughout the chapter.
:::

- `v.get` returns the current value of the variable
- `v.set(i: Int)` changes the current value of the variable to `i`

```{index}
single: ! memory store
single: operational semantics; memory store
```

We think of the state of the program (memory store), which we write $M$, as a map that associates identifiers with variable objects.

```{index}
single: ! semantics; big-step
single: inference rule
single: operational semantics; big-step judgment
single: operational semantics; expression evaluation
single: variable; operational semantics
```

We write $(e, M) \Downarrow r$ to mean "expression $e$ evaluates to integer value $r$ in store $M$." The big-step evaluation rules are:

$$
\text{(E-Const)}\quad (c, M) \Downarrow c
\qquad\qquad
\text{(E-Var)}\quad \frac{M(x) = v}{(x, M) \Downarrow v.\text{get}}
$$

$$
\text{(E-Plus)}\quad \frac{(e_1, M) \Downarrow r_1 \qquad (e_2, M) \Downarrow r_2}{(e_1 + e_2, M) \Downarrow r_1 + r_2}
$$

$$
\text{(E-Minus)}\quad \frac{(e_1, M) \Downarrow r_1 \qquad (e_2, M) \Downarrow r_2}{(e_1 - e_2, M) \Downarrow r_1 - r_2}
$$

```{index}
single: operational semantics; statement execution
single: operational semantics; assignment
```

In contrast to expression evaluation, statement execution does not yield a value; its consequence is the resulting memory store $M'$. We write $(S, M) \Downarrow M'$ to mean "executing statement $S$ in store $M$ terminates in store $M'$":

$$
\text{(S-Assign)}\quad \frac{(e, M) \Downarrow r}{(x = e, M) \Downarrow M'}
$$

where $M'(x).\text{get} = r$ and $M'(y) = M(y)$ for all $y \neq x$.

$$
\text{(S-Seq)}\quad \frac{(S_1, M) \Downarrow M' \qquad (S_2, M') \Downarrow M''}{(S_1; S_2, M) \Downarrow M''}
$$

$$
\text{(S-While-False)}\quad \frac{(e, M) \Downarrow 0}{(\text{while } (e)\; S, M) \Downarrow M}
$$

$$
\text{(S-While-True)}\quad
\frac{\begin{array}{c}
(e, M) \Downarrow r \quad (r \neq 0) \qquad (S, M) \Downarrow M' \\
(\text{while } (e)\; S, M') \Downarrow M''
\end{array}}{(\text{while } (e)\; S, M) \Downarrow M''}
$$

Note that the connection between the various statements is that they share a single store: in `x = 2; y = x + 1`, the second reference to `x` reflects the effect of the first assignment because both statements operate on the shared store $M$.

### The interpreter program

```{index}
single: imperative programming; interpreter
single: algebraic data type; interpreter representation
single: interpreter; expression evaluation
single: interpreter; statement execution
single: pattern matching
```

The operational semantics rules above translate almost line-for-line into a Scala interpreter using algebraic data types (`enum`) and structural recursion. Keeping `Cell` as a mutable variable object preserves the distinction between a variable's *identity* (the cell stored in `M`) and its current *value*:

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

```{index}
single: interpreter; mutable store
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

Notice how each `case` in `eval` and `exec` corresponds directly to one inference rule above. As in [](40-functional.md), we could also formulate a purely functional store (`Map[String, Int]`) where `exec` returns an updated `Store` rather than mutating `Cell` instances in place.

The full project implementation is available in the [misc-scala imperative interpreter](https://github.com/lucproglangcourse/misc-scala/tree/master/src/main/scala/imperative) repository.
A companion version based on F-algebras with explicit runtime error handling is available in [simpleimperative-algebraic-scala](https://github.com/lucproglangcourse/simpleimperative-algebraic-scala).

## Case study: a simple imperative language with records

```{index}
single: ! record
```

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

The record type definitions in the previous example correspond to mutable classes in Scala 3:

```scala
class StudentCourseRecord(
  var firstExamScore: Int = 0,
  var secondExamScore: Int = 0,
  var totalScore: Int = 0
)

class StudentSemRecord(
  var course1: StudentCourseRecord | Null = null,
  var course2: StudentCourseRecord | Null = null
)
```

```{index}
single: ! L-value
single: ! R-value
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

### Structured operational semantics (SOS)

```{index}
single: operational semantics; records
```

We first formalize the intuitive execution semantics of the toy language. As before, the point of doing this is to present the basic ideas in the interpreter without getting tied up in the programming details of the interpreter. In any case, these details are presented later in this lecture. In particular, in this initial first cut, we will begin by ignoring declarations. Also, in this new presentation, we extend the memory store to map identifiers not only to integer variable objects but also to record objects, each of which maps field names to their corresponding variable objects.

Recall that we viewed variables as objects with two capabilities:

- `get` returns the current R-value of the variable
- `set(v: Value)` changes the current value of the variable to `v`

A **record** extends this model with a third capability:

- `lookup(f: String)` returns the L-value (mutable cell) of field `f`

:::{important}
**L-values vs. R-values**

Separating L-values (mutable storage locations such as `x` or `e.f`) from R-values (the values stored in those locations) is what lets an operational semantics model assignment and aliasing cleanly. Both `evalL` and `evalR` mirror this distinction directly in the interpreter below.
:::

```{index}
single: evaluation; L-value
single: evaluation; R-value
single: record; field selection
```

We now distinguish three big-step judgments over the memory store $M$:

- **R-value evaluation:** $(e, M) \Downarrow v$ — expression $e$ evaluates to R-value $v$ (an integer or record) in store $M$.
- **L-value evaluation:** $(L, M) \downarrow \ell$ — L-value expression $L$ evaluates to mutable cell $\ell$ in store $M$.
- **Statement execution:** $(S, M) \Downarrow M'$ — executing statement $S$ in store $M$ terminates in store $M'$.

**Evaluating L-values:** A variable evaluates to its cell in $M$; a field selection $e.f$ evaluates $e$ to a record $r$ and looks up field $f$:

$$
\text{(L-Var)}\quad \frac{M(x) = \ell}{(x, M) \downarrow \ell}
$$

$$
\text{(L-Field)}\quad \frac{(e, M) \Downarrow r \qquad r.\text{lookup}(f) = \ell}{(e.f, M) \downarrow \ell}
$$

**Evaluating R-values:** Constants evaluate to themselves; reading an L-value evaluates it to cell $\ell$ and calls $\ell.\text{get}$; arithmetic operates on integer R-values:

$$
\text{(R-Const)}\quad (c, M) \Downarrow c
\qquad\qquad
\text{(R-LVal)}\quad \frac{(L, M) \downarrow \ell}{(L, M) \Downarrow \ell.\text{get}}
$$

$$
\text{(R-Plus)}\quad \frac{(e_1, M) \Downarrow v_1 \qquad (e_2, M) \Downarrow v_2}{(e_1 + e_2, M) \Downarrow v_1 + v_2}
$$

$$
\text{(R-Minus)}\quad \frac{(e_1, M) \Downarrow v_1 \qquad (e_2, M) \Downarrow v_2}{(e_1 - e_2, M) \Downarrow v_1 - v_2}
$$

**Executing statements:** Sequence and `while` follow the same rules as in the {ref}`earlier imperative case study <simple-imperative-sos>`. Assignment evaluates the left-hand side $L$ to cell $\ell$ and the right-hand side $e$ to R-value $v$, then updates $\ell.\text{set}(v)$:

$$
\text{(S-Assign-LVal)}\quad \frac{(L, M) \downarrow \ell \qquad (e, M) \Downarrow v}{(L = e, M) \Downarrow M'}
$$

where $M'(\ell) = v$ and $M'(y) = M(y)$ for all $y \neq \ell$.

### Implementation

```{index}
single: interpreter; record extension
```

The Scala interpreter below implements `evalL`, `evalR`, and `exec` directly from the rules above; `Value` includes `deriving CanEqual` (introduced in [](30-objectoriented.md)) so the `==` assertion in the trace below type-checks under strict multiversal equality.

```scala
object RecordsInterpreter:
  /** Runtime values: integers or records mapping field names to mutable cells. */
  enum Value derives CanEqual:
    case IntVal(n: Int)
    case RecVal(fields: Map[String, Cell])

  /** Mutable cell holding a runtime value; provides L-value identity. */
  final class Cell(private var value: Value):
    def get: Value = value
    def set(next: Value): Unit = value = next

  type Store = Map[String, Cell]

  /** L-value expressions that evaluate to a mutable Cell. */
  enum LVal:
    case Var(name: String)
    case Field(target: Expr, field: String)

  /** R-value expressions that evaluate to a runtime Value. */
  enum Expr:
    case NewRecord(fields: List[String])
    case Read(lval: LVal)
    case Const(n: Int)
    case Plus(left: Expr, right: Expr)
    case Minus(left: Expr, right: Expr)

  /** Statements that update cells in the shared store. */
  enum Stmt:
    case Assign(target: LVal, expr: Expr)
    case Seq(first: Stmt, second: Stmt)
    case While(guard: Expr, body: Stmt)

  /** Evaluates an L-value expression to its mutable cell (L-Var, L-Field). */
  def evalL(lval: LVal, store: Store): Cell = lval match
    case LVal.Var(x) => store(x)
    case LVal.Field(e, f) =>
      evalR(e, store) match
        case Value.RecVal(fields) => fields(f)
        case Value.IntVal(n) =>
          sys.error(s"Expected record for .$f, found $n")

  /** Evaluates an R-value expression to a Value. */
  def evalR(expr: Expr, store: Store): Value = expr match
    case Expr.NewRecord(fs) =>
      Value.RecVal(fs.map(f => f -> Cell(Value.IntVal(0))).toMap)
    case Expr.Read(lv) => evalL(lv, store).get
    case Expr.Const(c) => Value.IntVal(c)
    case Expr.Plus(e1, e2) =>
      (evalR(e1, store), evalR(e2, store)) match
        case (Value.IntVal(a), Value.IntVal(b)) => Value.IntVal(a + b)
        case _ => sys.error("Expected Int operands for +")
    case Expr.Minus(e1, e2) =>
      (evalR(e1, store), evalR(e2, store)) match
        case (Value.IntVal(a), Value.IntVal(b)) => Value.IntVal(a - b)
        case _ => sys.error("Expected Int operands for -")

  /** Executes a statement against the shared store. */
  def exec(stmt: Stmt, store: Store): Unit = stmt match
    case Stmt.Assign(lv, e) =>
      val cell = evalL(lv, store)
      val v = evalR(e, store)
      cell.set(v)
    case Stmt.Seq(s1, s2) =>
      exec(s1, store)
      exec(s2, store)
    case Stmt.While(e, body) =>
      evalR(e, store) match
        case Value.IntVal(0) => ()
        case Value.IntVal(_) =>
          exec(body, store)
          exec(stmt, store)
        case Value.RecVal(_) => sys.error("Expected Int guard in while")
```

```{index}
single: aliasing
single: record; mutable cell
```

Tracing the `StudentSemRecord` aliasing assignment `r.course2 = r.course1` makes reference semantics concrete—updating `r.course1.firstExamScore` is immediately visible through `r.course2`:

```scala
import RecordsInterpreter.*
import LVal.*, Expr.*, Stmt.*

val store: Store = Map("r" -> Cell(Value.IntVal(0)))
val courseFields = List("firstExamScore", "secondExamScore", "totalScore")
val semFields = List("course1", "course2")

val course1 = Field(Read(Var("r")), "course1")
val course2 = Field(Read(Var("r")), "course2")

val program = Seq(
  Assign(Var("r"), NewRecord(semFields)),
  Seq(
    Assign(course1, NewRecord(courseFields)),
    Seq(
      Assign(Field(Read(course1), "firstExamScore"), Const(25)),
      Seq(
        Assign(course2, Read(course1)),
        Assign(Field(Read(course1), "firstExamScore"), Const(30))
      )
    )
  )
)

exec(program, store)
val aliased = evalR(Read(Field(Read(course2), "firstExamScore")), store)
assert(aliased == Value.IntVal(30))
```

The complete project implementation for the simple imperative language with records is available in the [misc-scala records interpreter](https://github.com/lucproglangcourse/misc-scala/tree/master/src/main/scala/records) repository.

## Type systems

```{index}
single: type system
```

Type systems are an important aspect of programming languages. We identify four largely orthogonal dimensions in the type system design space:

| Dimension | Core question |
|---|---|
| Static vs. dynamic | When are type constraints checked? |
| Strong vs. weak (informal) | Which mismatches are rejected, converted, or left unchecked? |
| Explicit vs. inferred | How much type information must the programmer write? |
| Nominal vs. structural | How is type compatibility determined? |

```{index}
single: type system; static versus dynamic
single: type checking; static
single: type checking; dynamic
```

**Static versus dynamic** is about when a constraint is enforced. A static check rejects a program before execution; a dynamic check uses the values encountered during execution. A language can use both: Scala infers many types statically and still checks array bounds at runtime. An annotation need not imply runtime enforcement: ordinary Python function annotations are not enforced by the interpreter.

```{index}
single: type system; strong versus weak
```

**Strong versus weak** has no single formal definition. Rather than rank languages, ask what a particular operation does: does it reject incompatible operands, convert them implicitly, or allow the programmer to override a guarantee? A defined coercion is not the same as an unsafe reinterpretation of memory. For example, take `1 - "2"`:

- **Scala:** The compiler rejects the expression: integer subtraction does not accept a string operand.
- **Python:** Evaluating the expression raises `TypeError`; Python does not silently convert the string to a number here.
- **JavaScript:** Subtraction converts the string to a number and returns `-1`.

Python and JavaScript both decide what to do here at runtime, but they make different choices. Even within one language, conversion rules can vary by operator: JavaScript's `1 + "2"` produces the string `"12"`.

### What type checking buys us

```{index}
single: type checking
```

Types can improve **reliability** by rejecting incompatible uses and **maintainability** by identifying callers affected by a contract change. An ADT can narrow the states that **tests** must consider, but it cannot tell us whether each case implements the right policy. Dynamic checks can reject bad inputs at a boundary and allow flexible composition; a mismatch may then surface only on a path we execute. Neither ordinary static typing nor dynamic checking establishes a bound on **space** or execution time.

```{index}
single: ! semantics; small-step
```

The big-step rules above ($\Downarrow$) relate an expression or statement in an initial store directly to its result when evaluation terminates. Small-step rules ($\rightarrow$) instead describe one transition at a time, from the current expression or statement and store to the next configuration.

```{index}
single: ! type safety
seealso: type safety; memory safety
```

In a simple small-step model, *progress* says a well-typed closed program can take a step or has reached an allowed outcome; *preservation* says taking a step maintains the typing judgment. Together they rule out getting stuck on an operation the type system guarantees. They do not rule out infinitely many steps, a specified exception, or a well-typed wrong answer.

```{index}
single: host language
single: object language
single: type checking; host versus object language
seealso: object language; host language
```

Our records interpreter illustrates the scope of the guarantee. Scala checks how the **host** interpreter uses `Expr` and `Value`. The **object** language's `Plus` node still accepts two arbitrary expressions. Evaluation can therefore discover a record where it needs an integer. To reject such a program before evaluation, we would need to check the object language or encode its typing rules in its representation.

### Memory safety and runtime failures

```{index}
single: ! memory safety
single: memory safety; bounds checking
single: memory safety; lifetime
single: stack safety
single: garbage collection; reachability
single: JVM; heap and stack
single: stack overflow
single: heap; memory exhaustion
seealso: memory safety; type safety
```

**Memory safety** is about valid access: an access stays within the intended object and does not use storage after its lifetime ends. In managed code the runtime helps enforce these rules on stack and heap operations. A rejected array access is a program failure, not a breach of memory safety. These access guarantees do not bound call depth or the number of live heap objects. Here *stack-safe recursion* means keeping call-stack use bounded as input grows. It says nothing about heap use, and garbage collection cannot reclaim objects that the program still keeps reachable. The [JVM specification, §§2.5.2–2.5.3](https://docs.oracle.com/javase/specs/jvms/se25/html/jvms-2.html#jvms-2.5.2) distinguishes exceeding the permitted call-stack size (`StackOverflowError`) from running out of available heap (`OutOfMemoryError`).

```{index}
single: failure; domain
single: failure; resource exhaustion
single: failure; environmental
```

Even with static type safety and runtime memory safety, a program can fail in several ways:

- **Domain and checked failures:** Integer division by zero may raise an exception; a counter may wrap silently; a bounds check can reject an index. A well-typed answer may still violate the specification.
- **Resource exhaustion:** Deep calls can exhaust the stack; retained snapshots or an unbounded queue can fill the heap; a program can also run out of file descriptors, connections, or disk space.
- **Failure to make progress:** A loop or search may diverge; a concurrent program can deadlock, livelock, or starve an activity. These can occur even with bounded stack and heap use.
- **Performance collapse:** Paging thrashing repeatedly moves pages between memory and storage. In [GC thrashing](https://docs.oracle.com/en/java/javase/25/troubleshoot/troubleshooting-memory-leaks.html), repeated collections may consume most of the runtime while reclaiming little space. Contention, scheduling overhead, or a growing backlog can also ruin throughput or latency without producing an exception.
- **Environmental failures:** A device can fail, permissions can change, or a remote service can time out. A successful local type check does not make these events impossible.

The sliding window in [](40-functional.md) separates **live storage** from **allocation over time**. A window of fixed capacity $k$ retains $O(k)$ element references. An implementation that copies a full window at each of $n$ steps can allocate $O(nk)$ reference slots cumulatively even if each snapshot is consumed and discarded immediately. Keeping every snapshot can make $O(nk)$ of those slots live at once. These bounds do not count arbitrary-sized input elements, line buffering, or a downstream queue. A space bound for the algorithm is not a memory budget or a latency guarantee for the whole system.

Additional information is available in these references:

- [design space and tradeoffs](https://en.wikipedia.org/wiki/Type_system)
- [representative examples](https://en.wikipedia.org/wiki/Comparison_of_type_systems)
- [comprehensive list](https://en.wikipedia.org/wiki/Comparison_of_programming_languages_by_type_system)
- [presentation slides 10-29](http://klaeufer.github.io/luc-amc.html#(10))
- [performance implications/shootout](https://benchmarksgame-team.pages.debian.net/benchmarksgame/which-programs-are-fastest.html)

### Cardelli/Wegner polymorphism taxonomy

```{index}
single: polymorphism
single: polymorphism; Cardelli–Wegner taxonomy
single: polymorphism; parametric
single: polymorphism; inclusion
single: polymorphism; ad hoc
single: polymorphism; coercion
single: subtype polymorphism
single: Cardelli, Luca
single: Wegner, Peter
see: subtype inclusion; subtype polymorphism
```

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

```{index}
single: ! domain-specific language
single: domain-specific language; internal
single: domain-specific language; external
see: DSL; domain-specific language
```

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

In addition, there is a continuum between ordinary APIs and internal DSLs, e.g.:

```text
API -------------------> "fluent" API -------------------> (internal) DSL
 |                            |                                |
 v                            v                                v
Java/Scala              Java Stream,                     sbt settings,
collections             StringBuilder                    ScalaTest matchers
```

Additional information is available in these references:

- [Domain-Specific Language on the C2 Wiki](http://c2.com/cgi/wiki?DomainSpecificLanguage)
- [Martin Fowler on Fluent Interfaces](https://martinfowler.com/bliki/FluentInterface.html)
- [Martin Fowler on Domain-Specific Languages](https://martinfowler.com/bliki/DomainSpecificLanguage.html)
- [Martin Fowler, *Domain-Specific Languages* (book page)](https://martinfowler.com/books/dsl.html)
- [Domain-specific language (Wikipedia)](https://en.wikipedia.org/wiki/Domain-specific_language)
- [SE Radio episode 182](http://feedproxy.google.com/~r/se-radio/~3/2VCOnKZ97MU/)

:::{tip} NFR Scorecard
For the Scala interpreters and their operational rules:

- **Testability — Strong.** Small ASTs isolate evaluation cases such as assigning through two aliases to the same record field.
- **Reliability — Conditional.** Scala checks the interpreter's use of its ADTs; it does not establish that every interpreted expression uses values of the right kind.
- **Maintainability — Conditional.** Separate syntax and evaluation rules make extensions visible, but the AST, rules, and evaluator must agree.
- **Constant-space scalability — Challenging.** The tree-walking implementation retains the program AST and may use stack space proportional to evaluation depth. Store size is a separate bound.
:::

## Practice

1. **Extend the SOS interpreter.** Add a `Times(left: Expr, right: Expr)` case to `Expr` and an `If(guard: Expr, thenBranch: Stmt, elseBranch: Stmt)` case to `Stmt`. Write the corresponding SOS inference rules and extend `eval` and `exec` in Scala 3.9.0.
2. **Switch to an immutable store.** Rewrite `eval` and `exec` using `type Store = Map[String, Int]` where `exec(stmt: Stmt, store: Store): Store` returns an updated map instead of mutating `Cell` objects. What becomes harder when you later add aliased records?
3. **Compare type-system choices.** Pick a language you have used and give concrete examples of when checks occur, which conversions are allowed, how type information is supplied, and how compatibility is decided. Identify one guarantee that your examples do not establish.
4. **Distinguish API from internal DSL.** Compare a standard collection API call with an internal DSL (such as Scala test matchers or an sbt build definition) and identify which host-language features make the DSL read like domain notation.

5. **Distinguish host and object languages.** Construct an AST that the Scala records interpreter accepts as an `Expr` but rejects when evaluated. What would a separate checker need to know to reject that AST before evaluation?
6. **Find residual failures.** Give three distinct ways a statically type-safe, memory-safe program can fail a runtime requirement. Include one failure that raises no exception and remains possible with bounded stack and heap use. For each, name the requirement and say how you would detect the failure.

## Where we go next

This chapter connects programming paradigms to the mechanisms that make programs executable and meaningful: lexers, parsers, abstract syntax trees, structured operational semantics (SOS), type systems, and domain-specific languages. Translating big-step SOS rules directly into a Scala interpreter demonstrates how algebraic data types and structural recursion implement formal semantics.

So far, every program we have formalized has executed one step at a time in a single sequential thread. In the [concurrency chapter](60-concurrency.md), we lift that assumption and examine what happens when multiple activities interleave over shared state—or avoid sharing state altogether through immutability, bounded queues, and futures.

## Further reading

- **Alfred V. Aho, Monica S. Lam, Ravi Sethi, and Jeffrey D. Ullman, *Compilers: Principles, Techniques, and Tools* (2nd ed., Addison-Wesley, 2006).** The authoritative reference on lexing, parsing, semantic analysis, and code generation.
- **Benjamin C. Pierce, *Types and Programming Languages* (MIT Press, 2002).** Comprehensive treatment of type theory, operational semantics, and type safety.
- **Glynn Winskel, *The Formal Semantics of Programming Languages* (MIT Press, 1993).** Rigorous introduction to operational, denotational, and axiomatic semantics.
- **Terence Parr, *The Definitive ANTLR 4 Reference* (Pragmatic Bookshelf, 2013).** Practical guide to grammar design and parser generation with ANTLR.
- **Martin Fowler, *Domain-Specific Languages* (Addison-Wesley, 2010).** Comprehensive guide to internal and external DSL design patterns.

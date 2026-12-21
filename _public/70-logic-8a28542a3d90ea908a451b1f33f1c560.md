# The Logic Programming Paradigm

```{index}
single: logic programming
```

In this chapter, we introduce the logic programming paradigm, which is based on formal logic. Programs are written as sets of facts and rules, and computation is performed by querying these facts and rules. Prolog is the most well-known logic programming language.

:::{note} NFR Design Forces
- **Testability:** Which queries check intended answers, and which also check termination or answer order?
- **Reliability:** Can the same relation behave differently when different arguments are instantiated?
- **Maintainability:** When does search control obscure the meaning of a rule?
- **Constant-space scalability:** What must backtracking remember as the search deepens?
:::

## Core Elements

```{index}
single: computation; logical deduction
single: logical deduction
```

The logic programming paradigm is characterized by **computation as logical deduction**.
Programs are expressed as sets of *facts* and *rules*, and execution consists of
querying these rules to derive conclusions. Rather than specifying *how* to compute,
logic programs specify *what* relationships hold, leaving the search for solutions
to the underlying inference engine.

### Facts

```{index}
single: ground term
single: logic programming; fact
```

A fact makes an unconditional assertion about an object or a relationship in the domain. For example, `parent(john, mary)` states that John is Mary's parent. This fact is *ground*: it contains no variables, and the engine can use it as a premise without first proving any other goal.

### Rules

```{index}
single: Horn clause
single: logic programming; rule
```

Rules extend what the engine can derive from the facts. A Prolog rule is a conditional Horn clause written `Head :- Body`, meaning *Head is true if Body is true*. A grandparent rule, for instance, can derive a grandparent relationship from two parent relationships rather than requiring each grandparent pair to be listed as a fact.

### Queries

```{index}
single: logic programming; query
```

A query asks the inference engine to satisfy one or more goals using the program's facts and rules. A query with no variables asks whether the stated relationship can be proved. When a query contains variables, the engine looks for bindings that make its goals true.

### Unification

```{index}
single: unification
single: variable; unification
seealso: unification; backtracking
```

To apply a fact or rule, the engine matches its head against the current goal by *unification*: it finds consistent substitutions for variables that make the two terms syntactically identical. These bindings also serve as parameter passing, connecting the arguments of the goal to the variables used in the rule body. See also pattern matching in [](40-functional.md), which uses a similar idea of matching terms by structure.

### Backtracking

```{index}
single: backtracking
single: choice point
single: search; backtracking
seealso: backtracking; nondeterminism
seealso: backtracking; cut operator
```

More than one fact or rule may unify with a goal. Prolog records the remaining alternatives at a *choice point* and explores the current branch first. If that branch fails, the engine returns to the most recent choice point with an untried alternative, undoes the bindings made since that point, and tries the next branch.

### Non-Determinism

```{index}
single: nondeterminism
single: nondeterminism; logical search
```

A query may have several solutions. Finding one does not exhaust the search: when asked for another, Prolog resumes backtracking from the remaining choice points. This can enumerate all solutions when the search reaches every successful branch; a branch that never terminates can prevent Prolog's depth-first search from reaching later alternatives.

### Declarative Semantics

```{index}
single: declarative programming
single: declarative semantics
single: semantics; declarative
seealso: declarative programming; logic programming
```

Facts and rules describe *what is true* rather than prescribing *how to compute* each answer. From this declarative perspective, execution is a form of theorem proving: the engine uses the inference rules to derive a goal from the program's clauses. The order in which Prolog searches for those proofs is a separate, operational concern.

### Other Elements

```{index}
single: negation as failure
```

With **negation as failure**, a goal is treated as false if the engine finishes searching without finding a proof. This is not the same as proving the goal's logical negation.

```{index}
single: constraint logic programming
see: CLP; constraint logic programming
```

**Constraint logic programming (CLP)** extends logic programming with constraints over domains such as integers, reals, or finite sets. For a broader overview of constraint programming, see [](75-otherparadigms.md). Logic programs can also use **meta-programming** to reason about themselves by treating rules and goals as data.

:::{note}
**Logic programming vs. other paradigms**

Unlike *imperative* programs that specify *how* to compute (step-by-step state changes), and unlike *functional* programs that express *what* to compute (as a composition of functions), logic programs specify *what relationships hold* and let the inference engine find solutions. This makes logic programming naturally *relational*: a predicate such as `grandparent(X, Y)` can be queried in multiple directions — "who are X's grandchildren?", "who are Y's grandparents?", or "are X and Y related?" — without writing separate functions for each direction. See also constraint programming in [](75-otherparadigms.md).
:::

## Hello World in Prolog

```{index}
single: Prolog
```

Prolog programs are *query-driven* rather than entry-point-driven: instead of a `main` method, you issue a query at the top level and the inference engine searches for solutions. Prolog does support I/O predicates (`write/1`, `nl/0`, `read/1`, `format/2`, etc.); the `hello/0` fact below uses them:

```prolog
% hello_world.pl
hello :- write('Hello, world!'), nl.
```

To run the query:

```prolog
?- hello.
% Output: Hello, world!
```

:::{note}
You can use SWI-Prolog, a popular and free Prolog implementation, to run the following examples live. SWI-Prolog is available for Windows, macOS, and Linux; an online version is also available at [SWISH](https://swish.swi-prolog.org/).
:::

## Basic Facts and Rules Example

Here is a simple Prolog program that defines family relationships:

```prolog
% family.pl
parent(john, mary).
parent(mary, susan).

grandparent(X, Y) :- parent(X, Z), parent(Z, Y).
```

You can query for grandparents:

```prolog
?- grandparent(john, susan).
% Output: true.

?- grandparent(mary, susan).
% Output: false.
```

In the following queries, the variable `X` is used to find all possible values that satisfy the relationship. In Prolog, variables start with an uppercase letter and represent unknowns that Prolog tries to solve for.

```prolog
?- grandparent(john, X).
% Output: X = susan.

?- grandparent(X, susan).
% Output: X = john.

?- grandparent(susan, X).
% Output: false.
```

```{index}
single: logic programming; search
single: Prolog; search and backtracking
```

The search tree for `grandparent(X, Y)` shows why matching the first goal of a rule does not guarantee a solution. Prolog tries the two matches for `parent(X, Z)` in fact order and explores each branch before moving on:

```text
grandparent(X, Y)
└── parent(X, Z)                     [choice point]
    ├── X = john, Z = mary
    │   └── parent(mary, Y)          [succeeds with Y = susan]
    └── X = mary, Z = susan
        └── parent(susan, Y)         [fails: no matching fact]
```

If asked for another answer, Prolog exhausts the first branch, returns to the choice point, and tries the second match. That branch fails, so there are no more solutions. The sliding-window relation uses the same search mechanism, but writes the two alternatives explicitly in the body of one rule.

(relational-sliding-window)=
### The sliding window as a relation

```{index}
single: relational programming
single: sliding window; relational implementation
```

Return to the {ref}`shared sliding-window specification <sliding-window-specification>`: for each incoming word, keep at most the last `Capacity` words in arrival order, including duplicates. Instead of updating a queue, describe how the previous window, the new word, and the next window fit together. There are two cases: append to a window with room; otherwise drop its oldest word before appending.

:::{note} Prolog syntax for the worked examples
`=` unifies terms without evaluating arithmetic: `X = 2 + 3` binds a fresh `X` to the term `2 + 3`. By contrast, `X is 2 + 3` evaluates the right-hand side and unifies `X` with the result `5`. The tests `=:=` and `=\=` evaluate both operands and check numeric equality and inequality, respectively. Arithmetic operands that are evaluated must already be sufficiently instantiated.

In a rule body, `A ; B` is disjunction: Prolog tries `A` first and can try `B` on backtracking. The prefix `\+` expresses negation as failure: `\+ Goal` succeeds if `Goal` fails and fails if `Goal` succeeds.
:::

Read `next_window/4` from its guards to its two alternatives. `integer/1` checks that `Capacity` is an integer, and `length(Previous, Size)` finds the size of the supplied list. The left branch appends when there is room; the right branch requires an exactly full window and unifies it with `[_Oldest | Rest]` to separate the oldest word from the rest. If the window is already oversized, neither branch succeeds.

In the PlDoc comments, `+Capacity` and `+Previous` mark inputs expected to be instantiated when called; `?Word` and `?Next` allow either a supplied term or a variable. `is semidet` documents that a call in the stated mode can succeed once or fail; it does not enforce that behavior. The `is` in this annotation is not the arithmetic operator.

```prolog
% Sliding-window relations over finite lists of pretokenized words.

%! next_window(+Capacity, +Previous, ?Word, ?Next) is semidet.
%  Previous is a proper list; reject a nonpositive capacity or oversized window.
next_window(Capacity, Previous, Word, Next) :-
    integer(Capacity),
    Capacity > 0,
    length(Previous, Size),
    ( Size < Capacity,
      append(Previous, [Word], Next)
    ; Size =:= Capacity,
      Previous = [_Oldest | Rest],
      append(Rest, [Word], Next)
    ).

%! sliding_windows(+Capacity, +Words, ?Windows) is semidet.
%  Start empty and relate a finite input list to one snapshot per word.
sliding_windows(Capacity, Words, Windows) :-
    integer(Capacity),
    Capacity > 0,
    window_history(Words, Capacity, [], Windows).

%! window_history(+Words, +Capacity, +Previous, ?Windows) is semidet.
%  Previous is the window just before the first remaining input word.
window_history([], _, _, []).
window_history([Word | Words], Capacity, Previous, [Next | Windows]) :-
    next_window(Capacity, Previous, Word, Next),
    window_history(Words, Capacity, Next, Windows).
```

```prolog
?- sliding_windows(3, [asdf, qwer, oiui, zxcv], Windows).
% Windows = [[asdf], [asdf,qwer], [asdf,qwer,oiui], [qwer,oiui,zxcv]].

?- next_window(3, [asdf, qwer, oiui], zxcv, [qwer, oiui, zxcv]).
% true.

?- next_window(3, [asdf, qwer, oiui], Word, [qwer, oiui, zxcv]).
% Word = zxcv.

?- next_window(3, [Oldest, qwer, oiui], zxcv, [qwer, oiui, zxcv]).
% The query succeeds without binding Oldest.
```

```{index}
single: predicate; bidirectional use
single: Prolog; relational execution
```

A bound result becomes a test; a variable in the word position lets unification recover that word. Nothing in the successor reveals the discarded oldest word. The final query supplies the previous list's shape deliberately: with a wholly unbound previous window, `length/2` can generate ever longer lists on backtracking, even though the capacity checks eventually reject each oversized candidate. A relation's meaning does not tell us which call patterns terminate.

```{index}
single: constant-space scalability; search
single: test oracle
```

An empty input list gives an empty history for positive capacity; a nonpositive capacity fails even on empty input. The history predicate is a **finite test oracle**, not the production stream processor. It receives an entire input list and, when asked to produce the history, retains every snapshot. For incremental processing, a driver could call `next_window/4` per word with a known previous window, emit the result, and discard old snapshots and search state.

## 8-Queens Example in Prolog

```{index}
single: eight queens problem
```

The 8-queens problem is to place 8 queens on a chessboard so that no two queens threaten each other.

```{index}
single: generate-and-test
single: search; generate-and-test
```

The 8-queens solution uses a *generate-and-test* strategy: `member/2` generates candidate row positions for each queen on backtracking, and `safe/1` tests that no two queens attack each other. Prolog's backtracking automatically explores the search tree: if placing a queen in a given row leads to a conflict, Prolog undoes that choice (backtracks) and tries the next candidate.

:::{note}
**Tracing the first few steps**

The recursive call `queens(Ns, Qs)` comes before `member/2`, so Prolog places the queens in the tail of the list before choosing a row for the current queen. With `Q` chosen and `Qs` already known, `\+ member(Q, Qs)` rejects a row already in use. In `no_attack/3`, arithmetic inequality rules out a shared row and a diagonal where the absolute row difference equals the column distance `D`. The goal `D1 is D + 1` computes the distance to the next column. If a test fails, Prolog tries the next available row choice, backing up to an earlier placement if necessary.
:::

```prolog
% 8queens.pl
safe([]).
safe([Q|Qs]) :- safe(Qs), no_attack(Q, Qs, 1).

no_attack(_, [], _).
no_attack(Q, [Q1|Qs], D) :-
  Q =\= Q1,
  abs(Q - Q1) =\= D,
  D1 is D + 1,
  no_attack(Q, Qs, D1).

queens([], []).
queens([N|Ns], [Q|Qs]) :-
  queens(Ns, Qs),
  member(Q, [1,2,3,4,5,6,7,8]),
  \+ member(Q, Qs),
  safe([Q|Qs]).

solve_queens(Solution) :-
  queens([1,2,3,4,5,6,7,8], Solution).
```

To run the query:

```prolog
?- solve_queens(S).
% S = [1, 5, 8, 6, 3, 7, 2, 4] .
```

To generate several solutions, use the semicolon (`;`) after each answer. At the top level, this requests another solution rather than introducing a disjunction into the query:

```prolog
?- solve_queens(S).
% S = [1, 5, 8, 6, 3, 7, 2, 4] ;
% S = [1, 6, 8, 3, 7, 4, 2, 5] ;
% S = [1, 7, 4, 6, 8, 2, 5, 3] ;
% S = [1, 7, 5, 8, 2, 4, 6, 3] ;
% ... (more solutions) ...
% false.
```

In this example, the `solve_queens/1` predicate finds a valid arrangement of queens on the chessboard, represented as a list where the index represents the column and the value at that index represents the row of the queen in that column.

## Performance, nondeterminism, and the cut operator

```{index}
single: cut operator
single: Prolog; cut
single: search; pruning
```

The **cut** operator, written `!`, lets a programmer **prune the search space** to improve efficiency or enforce determinism. When Prolog reaches a cut, the cut succeeds immediately and commits the current predicate invocation to the selected clause and to choices made by goals to the left of the cut. It does not discard choices made by the caller or prevent backtracking among goals to its right.

Consider `max/3` with `X` and `Y` supplied as numbers and the third argument left free:

```prolog
max(X, Y, X) :- X >= Y, !.
max(X, Y, Y).
```

If `X >= Y` holds, the cut commits to the first clause and prevents Prolog from also considering the second. If the comparison fails, Prolog never reaches the cut and can use the second clause instead. This makes the intended deterministic case concise and avoids searching an unnecessary alternative.

```{index}
single: logic programming; goal order
```

The trade-off is that a cut can change which answers a program returns, not just how efficiently it finds them. When that happens, the clauses alone do not give a declarative account of the answers: clause and goal order matter. This dependence on search strategy can make a program harder to reason about and less portable, and mistakes may surface only under a different call pattern.

Because of these drawbacks, the cut is often described as *"a necessary evil"* or
*"Prolog’s goto statement"*. More modern logic programming systems (e.g., Mercury,
constraint logic programming) try to avoid or replace cut with more principled
mechanisms for controlling search and determinism.

:::{tip} NFR Scorecard
For the Prolog relations and searches in this chapter:

- **Testability — Conditional.** The window relation checks expected snapshots directly, but a terminating query in one argument mode tells us little about termination in another.
- **Reliability — Conditional.** Unification enforces agreement between terms; it does not guarantee that a search finds an intended answer in time.
- **Maintainability — Conditional.** Facts and rules express relations directly, but goal order and cut can affect behavior in ways a declarative reading misses.
- **Constant-space scalability — Challenging.** Backtracking can retain additional choice points as search depth grows, even when answers are consumed one at a time.
:::

## Practice

1. **Trace unification and backtracking.** By hand, trace all solutions Prolog produces for `append(X, Y, [1, 2, 3])`, showing each unification step and where backtracking resumes.
2. **Use a predicate bidirectionally.** Write a Prolog predicate `my_reverse(Xs, Ys)` and test it in both directions (`my_reverse([1, 2, 3], R)` and `my_reverse(L, [3, 2, 1])`). Identify whether the reverse direction terminates after finding the first answer.
3. **Compare relational and functional definitions.** Contrast `member(X, Xs)` in Prolog with `xs.contains(x)` in Scala 3: what queries can `member` answer that a boolean function cannot?
4. **Analyze a cut (`!`).** Take a small Prolog predicate that uses a green cut vs. a red cut and show an input query where the red cut changes the set of logical solutions rather than merely pruning redundant search.

## Where we go next

Logic programming offers a radically different model of computation: programs declare *what is true* rather than prescribing *how to compute*. Prolog's execution model—depth-first search with backtracking, driven by unification—makes it natural for constraint satisfaction, pattern matching, parsing, type inference, and rule-based reasoning. Compared with [functional programming](40-functional.md), logic programming is relational rather than directional; compared with [imperative programming](20-imperative.md), control flow is managed by the inference engine rather than explicit loops.

In the chapter on [other paradigms](75-otherparadigms.md), we widen the lens to survey six additional paradigms—including **constraint programming** (which extends Prolog with domain-specific solvers like `clpfd`), declarative query/transformation languages, reactive streams, dataflow graphs, event-driven runtimes, and aspect-oriented programming.

## Further reading

- **Leon Sterling and Ehud Shapiro, *The Art of Prolog* (2nd ed., MIT Press, 1994).** Comprehensive treatment of Prolog programming techniques and relational design.
- **[SWI-Prolog manual](https://www.swi-prolog.org/pldoc/).** Reference documentation for the most widely used Prolog implementation.
- **Ivan Bratko, *Prolog Programming for Artificial Intelligence* (4th ed., Pearson, 2011).** Classic applications of Prolog to search, planning, and AI problems.
- **[SWISH online Prolog environment](https://swish.swi-prolog.org/).** Browser-based environment for experimenting with Prolog and `clpfd` queries.
- **[miniKanren](http://minikanren.org/).** Relational programming embedded in Scheme, Clojure, and other languages with a clean, complete search semantics.

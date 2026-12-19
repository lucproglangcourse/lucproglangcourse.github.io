# The Logic Programming Paradigm

In this chapter, we introduce the logic programming paradigm, which is based on formal logic. Programs are written as sets of facts and rules, and computation is performed by querying these facts and rules. Prolog is the most well-known logic programming language.

:::{note} NFR Design Forces
- **Testability:** Which queries check intended answers, and which also check termination or answer order?
- **Reliability:** Can the same relation behave differently when different arguments are instantiated?
- **Maintainability:** When does search control obscure the meaning of a rule?
- **Constant-space scalability:** What must backtracking remember as the search deepens?
:::

## Core Elements

The logic programming paradigm is characterized by **computation as logical deduction**.
Programs are expressed as sets of *facts* and *rules*, and execution consists of
querying these rules to derive conclusions. Rather than specifying *how* to compute,
logic programs specify *what* relationships hold, leaving the search for solutions
to the underlying inference engine.

### Facts

- Basic assertions about objects and relationships in the domain of discourse.
- Represent ground truths that the program can use in reasoning.

### Rules

- Conditional statements (Horn clauses) that describe relationships between facts.
- Expressed as `Head :- Body`, meaning *Head is true if Body is true*.

### Queries

- Questions posed to the inference engine.
- The engine attempts to satisfy queries using facts and rules.

### Unification

- A process of making two logical terms syntactically identical by finding
  consistent substitutions for variables.
- Drives both matching of queries with rules and parameter passing.
  See also pattern matching in [](40-functional.md), which uses a similar idea of matching terms by structure.

### Backtracking

- The search mechanism for exploring alternative inference paths.
- If one path fails, the engine backtracks to try other possibilities.

### Non-Determinism

- Multiple possible solutions may exist for a query.
- The inference engine can generate all solutions by systematically backtracking.

### Declarative Semantics

- Programs describe *what is true* rather than prescribing *how to compute*.
- Execution is a process of theorem proving, guided by the inference rules.

### Other Elements

- **Negation as failure**: something is assumed false if it cannot be proven true.
- **Constraint logic programming (CLP)**: extends logic programming with constraints
  over domains such as integers, reals, or finite sets.
  For a broader overview of constraint programming, see [](75-otherparadigms.md).
- **Meta-programming**: programs can reason about themselves by treating rules and
  goals as data.

:::{note}
**Logic programming vs. other paradigms**

Unlike *imperative* programs that specify *how* to compute (step-by-step state changes), and unlike *functional* programs that express *what* to compute (as a composition of functions), logic programs specify *what relationships hold* and let the inference engine find solutions. This makes logic programming naturally *relational*: a predicate such as `grandparent(X, Y)` can be queried in multiple directions — "who are X's grandchildren?", "who are Y's grandparents?", or "are X and Y related?" — without writing separate functions for each direction. See also the discussion of unification in [](50-representationinterpretation.md) and constraint programming in [](75-otherparadigms.md).
:::

## Hello World in Prolog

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

(relational-sliding-window)=
### The sliding window as a relation

Return to the [shared sliding-window specification](#sliding-window-specification): for each incoming word, keep at most the last `Capacity` words in arrival order, including duplicates. Instead of updating a queue, describe how the previous window, the new word, and the next window fit together. There are two cases: append to a window with room; otherwise drop its oldest word before appending.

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

A bound result becomes a test; a variable in the word position lets unification recover that word. Nothing in the successor reveals the discarded oldest word. The final query supplies the previous list's shape deliberately: with a wholly unbound previous window, `length/2` can generate ever longer lists on backtracking, even though the capacity checks eventually reject each oversized candidate. A relation's meaning does not tell us which call patterns terminate.

An empty input list gives an empty history for positive capacity; a nonpositive capacity fails even on empty input. The history predicate is a **finite test oracle**, not the production stream processor. It receives an entire input list and, when asked to produce the history, retains every snapshot. For incremental processing, a driver could call `next_window/4` per word with a known previous window, emit the result, and discard old snapshots and search state.

## 8-Queens Example in Prolog

The 8-queens problem is to place 8 queens on a chessboard so that no two queens threaten each other.

The 8-queens solution uses a *generate-and-test* strategy: `member/2` generates candidate row positions for each queen on backtracking, and `safe/1` tests that no two queens attack each other. Prolog's backtracking automatically explores the search tree: if placing a queen in a given row leads to a conflict, Prolog undoes that choice (backtracks) and tries the next candidate.

:::{note}
**Tracing the first few steps**

Prolog first tries `Q = 1` for the first queen (column 1). It then recursively tries to place the remaining queens. If `safe` fails at any point, Prolog backtracks and tries `Q = 2` for the conflicting queen, then `Q = 3`, etc. The first complete solution found is `[1, 5, 8, 6, 3, 7, 2, 4]`.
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

To generate several solutions, use the semicolon (`;`) after each answer:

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

One of the most infamous features of Prolog is the **cut** operator, written as `!`.
Its purpose is to **prune the search space** by committing the inference engine to
choices made so far and preventing backtracking past that point.

- **Intended use**: control search to improve efficiency or enforce determinism.

- **Semantics**: when the engine encounters `!`, it succeeds immediately but
  discards all alternative choices that led to the current goal.

- **Example**:

  ```prolog
  max(X, Y, X) :- X >= Y, !.
  max(X, Y, Y).
  ```

  Here, if `X >= Y` holds, the cut commits to the first rule, preventing Prolog
  from also considering the second rule.

- **Benefits**:
  \- Allows programmers to fine-tune performance.
  \- Makes certain deterministic rules concise.

- **Problems**:
  \- Breaks declarative semantics: program meaning now depends on control strategy.
  \- Can make logic programs harder to reason about and less portable.
  \- Errors involving cut are often subtle and non-intuitive.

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

Logic programming offers a radically different model of computation: programs declare *what is true* rather than prescribing *how to compute*. Prolog's execution model—depth-first search with backtracking, driven by unification—makes it natural for constraint satisfaction, pattern matching, parsing, type inference, and rule-based reasoning. Compared with functional programming ([](40-functional.md)), logic programming is relational rather than directional; compared with imperative programming ([](20-imperative.md)), control flow is managed by the inference engine rather than explicit loops.

In chapter [](75-otherparadigms.md), we widen the lens to survey six additional paradigms—including **constraint programming** (which extends Prolog with domain-specific solvers like `clpfd`), declarative query/transformation languages, reactive streams, dataflow graphs, event-driven runtimes, and aspect-oriented programming.

## Further reading

- **Leon Sterling and Ehud Shapiro, *The Art of Prolog* (2nd ed., MIT Press, 1994).** Comprehensive treatment of Prolog programming techniques and relational design.
- **[SWI-Prolog manual](https://www.swi-prolog.org/pldoc/).** Reference documentation for the most widely used Prolog implementation.
- **Ivan Bratko, *Prolog Programming for Artificial Intelligence* (4th ed., Pearson, 2011).** Classic applications of Prolog to search, planning, and AI problems.
- **[SWISH online Prolog environment](https://swish.swi-prolog.org/).** Browser-based environment for experimenting with Prolog and `clpfd` queries.
- **[miniKanren](http://minikanren.org/).** Relational programming embedded in Scheme, Clojure, and other languages with a clean, complete search semantics.

# Other Important Programming Paradigms

In this chapter, we survey six additional paradigms that complement the core paradigms studied earlier in the book. Rather than treating them as isolated mini-tutorials, we compare how each frames the same recurring problem—such as processing a stream of incoming observations—through a different central question:

| Paradigm | Central question |
|---|---|
| [Imperative](20-imperative.md) | Which state should I update next? |
| [Object-oriented](30-objectoriented.md) | Which object is responsible for processing this observation? |
| [Functional](40-functional.md) | What pure transformation produces the next value? |
| [Concurrent](60-concurrency.md) | Which activities can progress independently? |
| [Logic](70-logic.md) | Which facts and rules entail this query? |
| **Declarative** | What result do I want, independent of step-by-step control flow? |
| **Reactive** | How should changes propagate through composable event streams? |
| **Aspect-oriented** | How do I modularize concerns that cut across many modules? |
| **Dataflow** | Which computations are enabled as soon as their inputs arrive? |
| **Event-driven** | Which handler responds when this event occurs? |
| **Constraint** | Which variable assignments satisfy all stated constraints? |

:::{note} NFR Design Forces
- **Testability:** Can we drive a graph, event handler, or constraint model with controlled inputs?
- **Reliability:** Which dependencies, message shapes, or legal values can we state explicitly?
- **Maintainability:** Which decisions become easier to change, and which move into the execution model?
- **Constant-space scalability:** What accumulates behind a slow consumer or inside a growing search?
:::

## Declarative Programming

```{index}
single: ! declarative programming
```

Declarative programming shifts the programmer's focus from *how* to compute a result step by step to *what* result is desired. The runtime or query engine—rather than explicit loops written by the programmer—chooses the execution strategy. Both [functional](40-functional.md) and [logic](70-logic.md) programming sit on the declarative side of the spectrum, alongside domain-specific languages for queries, markup, and document transformation.

Declarative notation tends to be concise and close to domain concepts, making correctness easier to inspect. The trade-off is reduced visibility into execution mechanics: an innocent-looking query or stylesheet can hide expensive scans unless you understand the underlying optimizer or evaluator.

**Example: SQL**

```{index}
single: SQL
single: SQL; window function
single: sliding window; declarative SQL
```

SQL describes the desired result and leaves execution planning to the database. Use the four words from the {ref}`shared specification <sliding-window-specification>` as a finite SQLite relation. `pos` represents arrival order and is unique, even when words repeat. The capacity is fixed at three:

```sql
WITH observations(pos, word) AS (
  VALUES (1, 'asdf'), (2, 'qwer'), (3, 'oiui'), (4, 'zxcv')
)
SELECT pos, json_group_array(word) OVER (
  ORDER BY pos ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
) AS snapshot
FROM observations
ORDER BY pos;
```

`ROWS` counts observations, not distinct words or intervals of position values. At the start there are fewer than two preceding rows, so the first two snapshots are partial; the fourth is `["qwer","oiui","zxcv"]`. The inner `ORDER BY` determines frame membership and order, while the outer one orders the result rows. This query describes a finite batch result. A small frame does not rule out a sort or buffering elsewhere in the execution plan.

**Example: HTML**

```{index}
single: HTML; declarative representation
```

HTML declares document structure and semantics rather than issuing imperative drawing commands:

```html
<h1>Hello, world!</h1>
```

**Example: XML and XSLT**

```{index}
single: XML; declarative data representation
single: XPath
single: ! XSLT
```

XML encodes hierarchical data in a human- and machine-readable tree format (HTML shares SGML/markup roots with XML, though modern HTML5 is not strictly an XML subset—XHTML is). XSLT is a declarative language for pattern-driven, template-based transformation of XML trees into XML, HTML, or text, using XPath expressions to select matching nodes instead of writing imperative tree-walking loops.

The stylesheet below builds an HTML list of students whose grades exceed 90. The template matching `/` starts at the document node, so `students/student` selects the `student` children of the `students` element; the predicate `[grade > 90]` keeps only those whose `grade` is greater than 90 (`&gt;` is the XML escape for `>`). For each match, `xsl:value-of` reads the student's `name` into a list item, so the list contains Mary Smith and Alice Chen, but not John Doe.

```xml
<!-- students.xml (example input document) -->
<?xml version="1.0" encoding="UTF-8"?>
<students>
  <student id="s001">
    <name>Mary Smith</name>
    <grade>95</grade>
    <major>Computer Science</major>
    <email>mary.smith@example.edu</email>
    <enrolled>2023-09-01</enrolled>
  </student>
  <student id="s002">
    <name>John Doe</name>
    <grade>88</grade>
    <major>Mathematics</major>
    <email>john.doe@example.edu</email>
    <enrolled>2022-09-01</enrolled>
  </student>
  <student id="s003">
    <name>Alice Chen</name>
    <grade>92</grade>
    <major>Physics</major>
    <email>alice.chen@example.edu</email>
    <enrolled>2023-01-15</enrolled>
  </student>
</students>

<!-- transform.xslt (example stylesheet for transformation to HTML) -->
<?xml version="1.0"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
  <xsl:template match="/">
    <html>
      <body>
        <h1>Students</h1>
        <ul>
          <xsl:for-each select="students/student[grade &gt; 90]">
            <li><xsl:value-of select="name"/></li>
          </xsl:for-each>
        </ul>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
```

## Reactive Programming

```{index}
single: ! reactive programming
single: reactive programming; push-based stream
single: stream; pull-based
single: ! stream; push-based
```

Reactive programming models computation around asynchronous data streams and the automatic propagation of change. Whereas [](40-functional.md) used *pull-based* `Iterator` pipelines (where the consumer asks for the next word), reactive streams are often *push-based* (or demand-signaled): producers emit events as they occur, and downstream operators (`map`, `filter`, `scan`) transform and forward updates automatically.

```{index}
single: ! backpressure
single: reactive programming; backpressure
seealso: reactive programming; backpressure
```

This model fits user interfaces, live dashboards, and telemetry streams naturally, and brings functional composition to time-varying values. The trade-off is extra conceptual overhead for reasoning about time, error propagation, subscription lifetimes, and **backpressure** (what happens when a fast producer outruns a slow consumer—the same tension we saw with bounded queues in [](60-concurrency.md)).

**Representative framework/library:** RxJS (Reactive Extensions for JavaScript)

:::{note}
RxJS is a *library*, not a language. The reactive paradigm is expressed directly at the language level in [Elm](https://elm-lang.org/) (pure functional reactive programming) and in Haskell's `reactive-banana` and `reflex` libraries. ReactiveX (Rx) is a cross-language API specification implemented as RxJS, RxJava, and others; in modern Scala 3, backpressured reactive streaming is typically built with [FS2](https://fs2.io/) or [ZIO Streams](https://zio.dev/).
:::

```{index}
single: RxJS
single: sliding window; reactive implementation
```

**Example (RxJS, in a Node.js ES module):**

```javascript
// Emit independent snapshots from a push source of pretokenized words.
import { from, scan } from 'rxjs';

/** Keep at most capacity words; reject nonpositive integral capacities. */
function windowStream(words$, capacity) {
  if (!Number.isInteger(capacity) || capacity <= 0) {
    throw new RangeError('capacity must be a positive integer');
  }
  return words$.pipe(scan(
    (previous, word) => [...previous, word].slice(-capacity),
    []
  ));
}

const words$ = from(['asdf', 'qwer', 'oiui', 'zxcv']);
windowStream(words$, 3).subscribe(snapshot => {
  console.log(snapshot.join(' '));
});
```

```{index}
single: constant-space scalability; buffering
```

Unlike the {ref}`pull-based example <functional-sliding-window>` using `Iterator.scanLeft`, the source delivers a value to the pipeline rather than the sink requesting the next one. RxJS `scan` uses the empty seed but does not emit it; an empty source produces no windows. Each update creates a new array: this code never mutates a published snapshot, and observers should treat it as read-only. The array source is a synchronous fixture; with an asynchronous producer, the accumulator's bounded size says nothing about pending work elsewhere. If receipts outpace processing across an asynchronous boundary, choose a buffering or flow-control policy; dropping words changes the shared contract.

## Aspect-Oriented Programming

```{index}
single: ! aspect-oriented programming
single: ! cross-cutting concern
see: AOP; aspect-oriented programming
```

Aspect-oriented programming (AOP) addresses *cross-cutting concerns*—responsibilities such as logging, authentication, metrics, or transaction management that span many unrelated modules and would otherwise be duplicated or tangled into core domain logic:

```text
                  Core domain modules
         +------------+------------+------------+
         |  Orders    |  Billing   |  Shipping  |
         +------------+------------+------------+
   Logging  ===========|============|============>  (cross-cutting)
   Security ===========|============|============>  (cross-cutting)
   Metrics  ===========|============|============>  (cross-cutting)
```

```{index}
single: ! advice
single: ! aspect
single: join point
single: ! pointcut
```

AOP encapsulates each cross-cutting concern in an *aspect* consisting of *pointcuts* (where to intercept execution) and *advice* (what to run before, after, or around matching join points). While this keeps core business logic uncluttered, implicit interception can obscure control flow and make local reasoning harder. In Scala and OO/functional designs, decorators/traits ([](30-objectoriented.md)) or higher-order function wrappers ([](40-functional.md)) often achieve similar separation more explicitly.

**Paradigm-defining language:** AspectJ

```{index}
single: AspectJ
```

**Example (AspectJ):**

```java
// Valid AspectJ syntax (compiled with ajc, the AspectJ compiler):
aspect LoggingAspect {
    before() : execution(* MyClass.myMethod(..)) {
        System.out.println("Method called!");
    }
}
```

:::{note}
AspectJ extends Java syntax and requires the AspectJ compiler (`ajc`) rather than `javac`. For projects that use Spring, the equivalent Spring AOP annotation approach (`@Aspect`, `@Before`) is often preferred as it integrates with the standard Java toolchain.
:::

Applied to the running example, a pointcut could time window updates across implementations without mixing timing code into the update logic. Keeping the instrumentation separate makes it easier to change, but also makes its activation less obvious from the update code alone.

## Dataflow Programming

```{index}
single: ! dataflow programming
single: dataflow programming; computation graph
```

Dataflow programming models a program as a directed graph of operations connected by data dependencies. Instead of a central program counter stepping through statements, each node fires as soon as its required input values arrive—making independent branches naturally parallelizable in signal processing, spreadsheets, and machine-learning computation graphs:

```text
   a = 2 -----\
               +---> [ add (+) ] ---> result = 5
   b = 3 -----/
   (node fires as soon as all input tokens are available)
```

Dataflow makes dependencies explicit and exposes parallelism automatically, but control-heavy logic with complex branching or stateful protocols can become awkward to express as a static graph.

**Representative environments:** LabVIEW, TensorFlow

```{index}
single: TensorFlow; computation graph
```

**Example (TensorFlow, Python):**

```python
import tensorflow as tf

# In TensorFlow 2.x, @tf.function traces a computation graph:
# result depends on the data flowing from a and b, not imperative control order.
@tf.function
def add(a, b):
    return a + b

result = add(tf.constant(2), tf.constant(3))
print(result)  # tf.Tensor(5, shape=(), dtype=int32)
```

For the word stream, a graph could connect tokenization to a stateful window node, then fan each snapshot out to a counter and a display. The window transitions still depend on arrival order; independent downstream work does not remove that dependency.

## Event-driven Programming

```{index}
single: ! event-driven programming
single: event-driven programming; callback
single: callback
```

Event-driven programming dispatches incoming events (user clicks, network packets, timers) to registered callbacks. The Node.js example below uses synchronous `EventEmitter` delivery as a deterministic fixture for word arrivals. In an application, a reader could emit those events as input becomes available.

```javascript
// Adapt word events to bounded state and independent snapshots.
import { EventEmitter } from 'node:events';

/** Register in arrival order; return a function that removes the listener. */
function watchWords(source, capacity, emitSnapshot) {
  if (!Number.isInteger(capacity) || capacity <= 0) {
    throw new RangeError('capacity must be a positive integer');
  }
  const window = [];
  const onWord = word => {
    if (window.length === capacity) window.shift();
    window.push(word);
    // The callback must not receive an alias to the mutable window.
    emitSnapshot(window.slice());
  };
  source.on('word', onWord);
  return () => source.off('word', onWord);
}

const source = new EventEmitter();
const stop = watchWords(source, 3, snapshot => {
  console.log(snapshot.join(' '));
});
for (const word of ['asdf', 'qwer', 'oiui', 'zxcv']) {
  source.emit('word', word);
}
stop();
```

```{index}
single: reactive programming; versus event-driven programming
seealso: event-driven programming; reactive programming
```

Because event-driven, reactive, dataflow, and concurrent models frequently overlap in practice, it helps to contrast their primary organizing abstractions directly:

```text
  Event-driven:  event ---> callback (ad-hoc control flow)
  Reactive:      event stream --[map]--> --[filter]--> --[scan]--> sink
  Dataflow:      inputs (a, b) ---> directed dependency graph ---> output
  Concurrent:    multiple activities overlapping in time (threads/fibers)
```

Plain event-driven code wires individual callbacks manually (which can degenerate into nested callback chains), whereas reactive programming lifts events into composable streams, dataflow structures computation as a dependency graph, and [concurrency](60-concurrency.md) governs overlapping execution and synchronization.

## Constraint Programming

```{index}
single: ! constraint programming
single: ! constraint programming; domain
single: ! constraint programming; propagation
seealso: constraint programming; logic programming
```

Constraint programming extends [logic programming](70-logic.md) by declaring mathematical constraints over variable domains (integers, reals, finite sets) and delegating search to a specialized solver. Instead of blindly generating candidate values and testing them afterward, a constraint solver *propagates* constraints to prune impossible domain values before backtracking (`label/1`).

```{index}
single: constraint logic programming
single: constraint programming; finite domain
single: finite-domain constraint
single: ! constraint programming; labeling
single: backtracking
```

In `clpfd`, `X in 1..9` restricts `X` to the integers from 1 through 9. The operators `#=` (arithmetic equality) and `#=<` (less than or equal to) post constraints even when variables are not yet bound. Plain Prolog `=` unifies terms without evaluating arithmetic, while `=<` evaluates and compares arithmetic expressions and requires their variables to have values. After propagation, `label/1` enumerates assignments that satisfy the constraints.

```prolog
:- use_module(library(clpfd)).

% Find two numbers X and Y that sum to 10 and are both between 1 and 9
solve(X, Y) :-
    X in 1..9,
    Y in 1..9,
    X + Y #= 10,
    label([X, Y]).

% Query: ?- solve(X, Y).
% X = 1, Y = 9 ; X = 2, Y = 8 ; ...
```

Constraint solvers excel at scheduling, routing, and combinatorial optimization problems where imperative search code would be brittle, though debugging performance can require understanding how constraints propagate and which variable-labeling heuristic is used.

```{index}
single: sliding window; capacity constraints
```

**Planning window capacities.** So far we have chosen a capacity and computed its windows. Now ask which capacities are feasible. Suppose two streams must keep at least two and one observations, respectively. Each observation uses one or two storage units, respectively, and together the streams have seven units. Model storage for full windows; this toy budget does not include runtime or queue overhead.

```prolog
% Plan steady-state capacity for two streams sharing a storage budget.
:- use_module(library(clpfd)).

%! window_budget(?First, ?Second) is semidet.
%  Post minimum histories and storage limits without enumerating assignments.
window_budget(First, Second) :-
    First in 2..7,
    Second in 1..7,
    First + 2 * Second #=< 7.

% ?- window_budget(First, Second), label([First, Second]).
% (First, Second): (2,1), (2,2), (3,1), (3,2), (4,1), (5,1).
```

```{index}
single: search; constraint propagation
single: search; pruning
```

Before enumeration, propagation can rule out a second-stream capacity of three: even the first stream's minimum would make the total eight. `label/1` then enumerates the remaining feasible pairs. This model chooses configuration values; it does not compute snapshots or guarantee that the resulting end-to-end system fits in memory.

**Compare the results.** The {ref}`Prolog relation <relational-sliding-window>` checks or generates a finite history; SQL expresses that history over ordered rows. The reactive pipeline and event callback emit snapshots one at a time, but make state and delivery visible in different places. The constraint model answers a different question: how much history can we afford? Use the same expected snapshots to compare behavior where the examples compute windows, then separately ask what each implementation retains and who controls delivery.

:::{tip} NFR Scorecard
Compare the examples rather than assigning one rating to every paradigm in the survey:

- **Testability — Strong for the capacity model.** Check feasible pairs against the budget; drive the event handler with a known arrival order and check its snapshots separately.
- **Reliability — Conditional for streams.** Well-typed events do not guarantee timely delivery, and overload needs an explicit policy.
- **Maintainability — Conditional for aspects.** Centralizing a cross-cutting policy helps edits but can make its points of application less visible.
- **Constant-space scalability — Conditional for streams; challenging for search.** Bound buffering and in-flight work in a pipeline; a solver's retained state may grow with the model and search strategy.
:::

## Practice

1. **Contrast pull vs. push streams.** Compare our pull-based `Iterator.scanLeft` sliding window from [](40-functional.md) with a push-based reactive stream. What happens in each model when the producer emits words ten times faster than the consumer can print them?
2. **Replace an aspect with explicit composition.** Take the `LoggingAspect` example and rewrite the same cross-cutting logging behavior in Scala 3 using either a stackable trait ([](30-objectoriented.md)) or a higher-order function wrapper ([](40-functional.md)). Compare what becomes more explicit and what becomes more verbose.
3. **Sketch a dataflow graph.** Draw an ASCII dataflow graph for computing `(a + b) * (c - d)` and identify which operations can fire in parallel as soon as their inputs arrive.
4. **Add a constraint in `clpfd`.** Extend the SWI-Prolog `solve(X, Y)` example to three variables `X, Y, Z in 1..9` with `all_different([X, Y, Z])` and `X + Y + Z #= 15`. Explain how constraint propagation reduces the search space before `label/1` runs.

## Where we go next

Beyond the core paradigms covered in earlier chapters, declarative, reactive, aspect-oriented, dataflow, event-driven, and constraint programming offer specialized models tailored to particular problem structures. Declarative languages (SQL, HTML, XSLT) separate *what* from *how*, sharing roots with [functional](40-functional.md) and [logic](70-logic.md) programming; reactive programming adds composable stream transformations to event-driven systems; dataflow schedules work by data availability; AOP modularizes cross-cutting concerns; and constraint programming strengthens logic programming with domain-specific solvers.

In practice, modern applications routinely blend paradigms—combining OO domain modeling, functional data transformations, backpressured reactive streams, and structured concurrency. In the [summary chapter](78-summary.md), we step back to synthesize all five course learning outcomes, compare paradigms side by side, and highlight cross-cutting themes across the entire book.

## Further reading

- **Martin Fowler, *Domain-Specific Languages* (Addison-Wesley, 2010).** Comprehensive guide to internal and external DSL design and implementation.
- **Stephen Blackheath and Anthony Jones, *Functional Reactive Programming* (Manning, 2016).** Approachable introduction to FRP concepts and their application.
- **[ReactiveX documentation](https://reactivex.io/).** Reference for the Rx family of reactive programming libraries (RxJS, RxJava, and others).
- **[SWI-Prolog CLP(FD) documentation](https://www.swi-prolog.org/man/clpfd.html).** Constraint logic programming over finite domains.
- **[FS2](https://fs2.io/), [Cats Effect](https://typelevel.org/cats-effect/), and [ZIO](https://zio.dev/).** Functional, backpressured streaming and structured concurrency in Scala 3.

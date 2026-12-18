# Other Important Programming Paradigms

In this chapter, we survey six additional paradigms that complement the core paradigms studied earlier in the book. Rather than treating them as isolated mini-tutorials, we compare how each frames the same recurring problem—such as processing a stream of incoming observations—through a different central question:

| Paradigm | Central question |
|---|---|
| Imperative ([](20-imperative.md)) | Which state should I update next? |
| Object-oriented ([](30-objectoriented.md)) | Which object is responsible for processing this observation? |
| Functional ([](40-functional.md)) | What pure transformation produces the next value? |
| Concurrent ([](60-concurrency.md)) | Which activities can progress independently? |
| Logic ([](70-logic.md)) | Which facts and rules entail this query? |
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

Declarative programming shifts the programmer's focus from *how* to compute a result step by step to *what* result is desired. The runtime or query engine—rather than explicit loops written by the programmer—chooses the execution strategy. Both functional ([](40-functional.md)) and logic ([](70-logic.md)) programming sit on the declarative side of the spectrum, alongside domain-specific languages for queries, markup, and document transformation.

Declarative notation tends to be concise and close to domain concepts, making correctness easier to inspect. The trade-off is reduced visibility into execution mechanics: an innocent-looking query or stylesheet can hide expensive scans unless you understand the underlying optimizer or evaluator.

**Example: SQL**

SQL describes the desired relation while leaving index selection and join order to the database query planner:

```sql
SELECT name FROM students WHERE grade > 90;
```

**Example: HTML**

HTML declares document structure and semantics rather than issuing imperative drawing commands:

```html
<h1>Hello, world!</h1>
```

**Example: XML and XSLT**

XML encodes hierarchical data in a human- and machine-readable tree format (HTML shares SGML/markup roots with XML, though modern HTML5 is not strictly an XML subset—XHTML is). XSLT is a declarative language for pattern-driven, template-based transformation of XML trees into XML, HTML, or text, using XPath expressions to select matching nodes instead of writing imperative tree-walking loops:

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

Reactive programming models computation around asynchronous data streams and the automatic propagation of change. Whereas chapter [](40-functional.md) used *pull-based* `Iterator` pipelines (where the consumer asks for the next word), reactive streams are often *push-based* (or demand-signaled): producers emit events as they occur, and downstream operators (`map`, `filter`, `scan`) transform and forward updates automatically.

This model fits user interfaces, live dashboards, and telemetry streams naturally, and brings functional composition to time-varying values. The trade-off is extra conceptual overhead for reasoning about time, error propagation, subscription lifetimes, and **backpressure** (what happens when a fast producer outruns a slow consumer—the same tension we saw with bounded queues in chapter [](60-concurrency.md)).

**Representative framework/library:** RxJS (Reactive Extensions for JavaScript)

:::{note}
RxJS is a *library*, not a language. The reactive paradigm is expressed directly at the language level in [Elm](https://elm-lang.org/) (pure functional reactive programming) and in Haskell's `reactive-banana` and `reflex` libraries. ReactiveX (Rx) is a cross-language API specification implemented as RxJS, RxJava, and others; in modern Scala 3, backpressured reactive streaming is typically built with [FS2](https://fs2.io/) or [ZIO Streams](https://zio.dev/).
:::

**Example (RxJS):**

```javascript
const clicks = fromEvent(document, 'click');
clicks.subscribe(() => console.log('Document clicked!'));
```

Here `fromEvent` turns discrete DOM click events into an observable stream, and `subscribe` attaches a sink that reacts whenever a new click arrives.

## Aspect-Oriented Programming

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

AOP encapsulates each cross-cutting concern in an *aspect* consisting of *pointcuts* (where to intercept execution) and *advice* (what to run before, after, or around matching join points). While this keeps core business logic uncluttered, implicit interception can obscure control flow and make local reasoning harder. In Scala and OO/functional designs, decorators/traits (chapter [](30-objectoriented.md)) or higher-order function wrappers (chapter [](40-functional.md)) often achieve similar separation more explicitly.

**Paradigm-defining language:** AspectJ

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

## Dataflow Programming

Dataflow programming models a program as a directed graph of operations connected by data dependencies. Instead of a central program counter stepping through statements, each node fires as soon as its required input values arrive—making independent branches naturally parallelizable in signal processing, spreadsheets, and machine-learning computation graphs:

```text
   a = 2 -----\
               +---> [ add (+) ] ---> result = 5
   b = 3 -----/
   (node fires as soon as all input tokens are available)
```

Dataflow makes dependencies explicit and exposes parallelism automatically, but control-heavy logic with complex branching or stateful protocols can become awkward to express as a static graph.

**Representative environments:** LabVIEW, TensorFlow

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

## Event-driven Programming

Event-driven programming organizes execution around an event loop that dispatches incoming events (user clicks, network packets, timers) to registered callbacks. It is the foundation of graphical user interfaces and single-threaded non-blocking I/O runtimes such as Node.js:

```javascript
// Node.js HTTP server: execution is driven by incoming request events
const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello, world!');
});
server.listen(3000);

// Browser: UI event drives a callback
document.querySelector('button')
  .addEventListener('click', () => alert('Button clicked!'));
```

Because event-driven, reactive, dataflow, and concurrent models frequently overlap in practice, it helps to contrast their primary organizing abstractions directly:

```text
  Event-driven:  event ---> callback (ad-hoc control flow)
  Reactive:      event stream --[map]--> --[filter]--> --[scan]--> sink
  Dataflow:      inputs (a, b) ---> directed dependency graph ---> output
  Concurrent:    multiple activities overlapping in time (threads/fibers)
```

Plain event-driven code wires individual callbacks manually (which can degenerate into nested callback chains), whereas reactive programming lifts events into composable streams, dataflow structures computation as a dependency graph, and concurrency (chapter [](60-concurrency.md)) governs overlapping execution and synchronization.

## Constraint Programming

Constraint programming extends logic programming (chapter [](70-logic.md)) by declaring mathematical constraints over variable domains (integers, reals, finite sets) and delegating search to a specialized solver. Instead of blindly generating candidate values and testing them afterward, a constraint solver *propagates* constraints to prune impossible domain values before backtracking (`label/1`):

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

:::{tip} NFR Scorecard
Compare the examples rather than assigning one rating to every paradigm in the survey:

- **Testability — Strong for isolated constraints.** Small models can be checked against known solutions; event-driven behavior also needs tests that control delivery order.
- **Reliability — Conditional for streams.** Well-typed events do not guarantee timely delivery, and overload needs an explicit policy.
- **Maintainability — Conditional for aspects.** Centralizing a cross-cutting policy helps edits but can make its points of application less visible.
- **Constant-space scalability — Conditional for streams; challenging for search.** Bound buffering and in-flight work in a pipeline; a solver's retained state may grow with the model and search strategy.
:::

## Practice

1. **Contrast pull vs. push streams.** Compare our pull-based `Iterator.scanLeft` sliding window from chapter [](40-functional.md) with a push-based reactive stream. What happens in each model when the producer emits words ten times faster than the consumer can print them?
2. **Replace an aspect with explicit composition.** Take the `LoggingAspect` example and rewrite the same cross-cutting logging behavior in Scala 3 using either a stackable trait (chapter [](30-objectoriented.md)) or a higher-order function wrapper (chapter [](40-functional.md)). Compare what becomes more explicit and what becomes more verbose.
3. **Sketch a dataflow graph.** Draw an ASCII dataflow graph for computing `(a + b) * (c - d)` and identify which operations can fire in parallel as soon as their inputs arrive.
4. **Add a constraint in `clpfd`.** Extend the SWI-Prolog `solve(X, Y)` example to three variables `X, Y, Z in 1..9` with `all_different([X, Y, Z])` and `X + Y + Z #= 15`. Explain how constraint propagation reduces the search space before `label/1` runs.

## Where we go next

Beyond the core paradigms covered in earlier chapters, declarative, reactive, aspect-oriented, dataflow, event-driven, and constraint programming offer specialized models tailored to particular problem structures. Declarative languages (SQL, HTML, XSLT) separate *what* from *how*, sharing roots with functional ([](40-functional.md)) and logic ([](70-logic.md)) programming; reactive programming adds composable stream transformations to event-driven systems; dataflow schedules work by data availability; AOP modularizes cross-cutting concerns; and constraint programming strengthens logic programming with domain-specific solvers.

In practice, modern applications routinely blend paradigms—combining OO domain modeling, functional data transformations, backpressured reactive streams, and structured concurrency. In chapter [](78-summary.md), we step back to synthesize all five course learning outcomes, compare paradigms side by side, and highlight cross-cutting themes across the entire book.

## Further reading

- **Martin Fowler, *Domain-Specific Languages* (Addison-Wesley, 2010).** Comprehensive guide to internal and external DSL design and implementation.
- **Stephen Blackheath and Anthony Jones, *Functional Reactive Programming* (Manning, 2016).** Approachable introduction to FRP concepts and their application.
- **[ReactiveX documentation](https://reactivex.io/).** Reference for the Rx family of reactive programming libraries (RxJS, RxJava, and others).
- **[SWI-Prolog CLP(FD) documentation](https://www.swi-prolog.org/man/clpfd.html).** Constraint logic programming over finite domains.
- **[FS2](https://fs2.io/), [Cats Effect](https://typelevel.org/cats-effect/), and [ZIO](https://zio.dev/).** Functional, backpressured streaming and structured concurrency in Scala 3.

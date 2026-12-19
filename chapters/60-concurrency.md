# The Concurrent Programming Paradigm

In this chapter, we introduce the concurrent programming paradigm, which allows multiple computations to occur simultaneously or in overlapping time periods. This is particularly useful for applications that require responsiveness, such as user interfaces, or for leveraging multi-core processors to improve performance.

:::{note} NFR Design Forces
- **Testability:** How can we check behavior that depends on the order of concurrent actions?
- **Reliability:** For shared state, what must always hold, and what progress must eventually occur?
- **Maintainability:** Where can a reader find the rules for who accesses or changes shared state?
- **Constant-space scalability:** What bounds pending work when producers outpace consumers?
:::

## Core Elements

The concurrent paradigm is characterized by **multiple sequences of execution
(progressing independently, potentially interacting with each other)**.
Concurrency allows programs to handle multiple tasks at once, overlap computation
with I/O, and exploit multicore architectures.

### Threads and Shared Memory

- **Threads** represent independent flows of control within a program.
- Multiple threads share memory; synchronization mechanisms (locks, mutexes,
  condition variables) ensure consistency.

### Synchronization

- Mechanisms such as **mutexes, semaphores, barriers, and monitors** coordinate
  access to shared resources.
- Avoids race conditions, deadlocks, and data corruption.

### Message Passing

- Concurrency via communication rather than shared state.
- Examples: channels (Rust), bounded queues (`java.util.concurrent.BlockingQueue`), actors (conceptual model implemented by libraries such as Apache Pekko or Akka).

### Futures and Promises

- Abstractions for values that may not yet be available.
- Simplify asynchronous programming by representing results of concurrent tasks.

### Data Parallelism

- Operations automatically distributed over data structures.
- Examples: Java parallel streams, Scala parallel collections.

### Actors and Reactive Models

- Concurrency modeled as independent **actors** that process messages sequentially.
- Strong isolation; avoids shared state issues.

### Examples Across Languages

```{list-table}
:header-rows: 1

* - Element
  - C/C++ (pthreads)
  - Java
  - Scala
  - Rust
* - Thread creation
  - `pthread_create(&tid, NULL, f, arg);`
  - `new Thread(() -> f()).start();`
  - `new Thread(() => f()).start()` or `Future(f())`
  - `thread::spawn(|| f());`
* - Mutex / lock
  - `pthread_mutex_lock(&m); ... pthread_mutex_unlock(&m);`
  - `synchronized(obj) { ... }`
  - `lock.synchronized(body)`
  - `let m = Mutex::new(...);` with `m.lock()`
* - Condition variable
  - `pthread_cond_wait(&cv, &m);`
  - `wait() / notify()` on objects
  - `Await.result(future, timeout)`
  - `Condvar::wait(&mut guard)`
* - Message passing
  - Not built-in (libraries required)
  - `BlockingQueue.put(msg)`
  - `queue.put(msg)` (JVM) or actor libraries
  - `let (tx, rx) = mpsc::channel(); tx.send(msg);`
* - Futures / promises
  - Not built-in
  - `CompletableFuture.supplyAsync(f)`
  - `val f = Future(compute)`
  - `let f = async { compute().await };`
* - Data parallelism
  - OpenMP or TBB (library-based)
  - `list.parallelStream().map(...)`
  - `List(...).par.map(...)`
  - `vec.par_iter().map(...)` (with Rayon crate)
* - Actors
  - Not standard
  - External libraries
  - Library-based (e.g., Apache Pekko, Akka)
  - External crates (e.g., Actix)
```

### Discussion

Concurrency is **not a single technique**, but a family of approaches to
overlapping computations.

- Low-level threads and locks offer flexibility but require careful handling of
  synchronization.
- Higher-level abstractions (futures, parallel collections, actors) increase
  safety and expressiveness.
- Languages like Rust enforce memory safety and data-race freedom at compile time,
  while Scala and Java provide rich libraries for structured concurrency.
- Choosing the right model depends on the problem: message-passing (actors, channels)
  suits distributed and reactive systems; data parallelism suits numerical workloads.

## Motivation

Why and when do we need concurrency?

- When it is a natural fit for the problem domain

  - multiple autonomous behaviors/simulations
  - user interfaces: timed events, background activities

- When the technical solution domain requires it

  - more efficient use of available resources: asynchronous computing
  - graphical user interfaces: queuing of low-level input events
  - multi-core systems
  - network services/distributed systems

These are some key concurrency considerations:

- physical (parallelism) versus logical concurrency
- speedup and when to expect it
- data parallelism versus task parallelism
- fine-grained versus coarse-grained concurrency

## Concurrency vs. Parallelism

Although often used interchangeably, **concurrency** and **parallelism** are
related but distinct concepts in programming.

### Concurrency

- **Definition**: Structuring a program as multiple tasks that can make progress
  independently.

- Emphasis: *Dealing with many things at once* (logical composition).

- A concurrent system may run on a single processor by interleaving tasks
  (time slicing), or on multiple processors.

- **Example**:

  - A web server that handles thousands of client requests by overlapping
    network I/O with computation.
  - Java: `CompletableFuture.supplyAsync(...)` to launch asynchronous tasks.
  - Scala: `Future(compute)` with `for`-comprehension and callback composition.
  - Rust: `async fn handler() { ... }` executed on an async runtime.
  - C/C++: cooperative scheduling or event loops layered on top of pthreads.

### Parallelism

- **Definition**: Using multiple processing units (cores, processors, machines)
  to perform computations simultaneously.

- Emphasis: *Doing many things at the same time* (physical execution).

- A parallel system requires hardware support for multiple execution units.

- **Example**:

  - A numerical algorithm that splits an array into parts and processes each
    part simultaneously.
  - Java: `list.parallelStream().map(...)` distributes work across cores.
  - Scala: `List(...).par.map(...)` uses parallel collections.
  - Rust: `vec.par_iter().map(...)` with the Rayon library.
  - C/C++: OpenMP pragmas (`#pragma omp parallel for`) for loop parallelism.

### Key Distinctions

```{list-table}
:header-rows: 1

* - Aspect
  - Concurrency
  - Parallelism
* - Primary goal
  - Handle multiple tasks logically at once
  - Speed up execution using multiple cores
* - Hardware requirement
  - Not required (can be simulated on a single CPU)
  - Requires multiple cores/CPUs or distributed systems
* - Typical mechanisms
  - Threads, async/await, actors, channels
  - Data parallel loops, SIMD, GPU kernels
* - Example use case
  - Web server handling requests
  - Matrix multiplication or image processing
```

![Interleaved and simultaneous tasks](images/concurrency.png)

### Discussion

- Concurrency is about **structure**: decomposing programs into independent
  activities that can interleave.
- Parallelism is about **execution**: exploiting hardware resources to
  perform computations faster.
- Many modern systems combine both:
  a concurrent web server (handling many connections) uses parallelism
  internally to process requests across CPU cores.

## Fine-grained vs. Coarse-grained Concurrency

A useful organizing principle for concurrent systems—discussed by C.A.R. Hoare in the context of communicating sequential processes—is the granularity of the concurrent activities:

**Fine-grained concurrency**

: Multiple *threads* within the same process that communicate via *shared memory*.
  Threads are lightweight (low overhead to create and switch), but coordinating shared memory requires careful synchronization (locks, mutexes, atomic variables) to avoid race conditions and deadlocks.

  Typical use cases: parallel computation over in-memory data structures, GUI event loops, concurrent server request handling within a single JVM process.

**Coarse-grained concurrency**

: Multiple *processes*, each with its own private address space, that communicate via *inter-process communication (IPC)* mechanisms or shared external resources (databases, message queues, file systems, network sockets).
  Processes are more isolated and fault-tolerant, but coordination is more expensive.

  Typical use cases: microservices, shell pipelines, distributed systems, producer-consumer architectures built on message queues.

```{list-table} Fine-grained vs. Coarse-grained Concurrency
:header-rows: 1

* -
  - Fine-grained
  - Coarse-grained
* - Unit of concurrency
  - Thread
  - Process
* - Communication
  - Shared memory
  - IPC, message queues, shared external resources
* - Isolation
  - Low (shared address space)
  - High (separate address spaces)
* - Overhead
  - Low
  - Higher
* - Failure isolation
  - Weak (a crash affects the whole process)
  - Strong (a crashed process does not affect others)
* - Scala/JVM examples
  - `Thread`, `Future`, `synchronized`, `AtomicReference`
  - shell pipelines, message brokers, microservices
```

In practice, most systems combine both granularities: a microservice (coarse-grained) may itself use a thread pool internally (fine-grained).

## Activity terminology and concerns

We distinguish several related concepts when designing concurrent programs:

| Concept | Distinction / role |
|---|---|
| Process vs. thread | A *process* has its own address space; *threads* share process memory while keeping private stacks and optional thread-local state. |
| Foreground vs. background | *Foreground* work interacts directly with the user or caller; *background* work runs asynchronously off the main/UI thread. |
| CPU-bound vs. I/O-bound | *CPU-bound* tasks are limited by processor cycles (speedup bounded by [Amdahl's Law](https://en.wikipedia.org/wiki/Amdahl%27s_law)); *I/O-bound* tasks spend most of their time waiting on disk, network, or timers. |
| Run-to-completion vs. coordination | Independent tasks simply finish and return a value; coordinated tasks must exchange data, wait on barriers, or respect shared invariants. |
| Progress reporting & cancellation | Long-running activities need structured ways to report partial progress and stop cleanly when results are no longer needed. |

The companion [concurrency-scala](https://github.com/lucproglangcourse/concurrency-scala) repository provides runnable Scala 3.9.0 examples contrasting CPU-bound work ([`CPUboundTasks.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/CPUboundTasks.scala)) and I/O-bound work ([`IOboundTasks.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/IOboundTasks.scala)).

## Thread safety

Thread safety is a property of code that guarantees safe execution by multiple threads at the same time. This is particularly important when threads share mutable state.

When unsynchronized threads read and update shared state, execution becomes *nondeterministic* and vulnerable to *race conditions* (data races where the outcome depends on scheduling). In [concurrency-scala](https://github.com/lucproglangcourse/concurrency-scala), [`ThreadSafety.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/ThreadSafety.scala) compares unsynchronized versus synchronized increments across trials, and [`UnsafeCounterHistogram.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/UnsafeCounterHistogram.scala) plots the empirical distribution of lost updates.

### Understanding the extent of nondeterminism

Consider two concurrent threads each incrementing a shared counter initialized to `0`:

```scala
// Thread 1                       // Thread 2
/*f1*/ val local1 = shared        /*f2*/ val local2 = shared
/*s1*/ shared = local1 + 1        /*s2*/ shared = local2 + 1
```

Two of the six possible schedules produce different final values:

```text
  Serialized schedule (result = 2)       Lost-update schedule (result = 1)
  --------------------------------       ---------------------------------
  T1: f1 (reads 0)                       T1: f1 (reads 0)
  T1: s1 (writes 1)                      T2: f2 (reads 0)  <-- stale read
  T2: f2 (reads 1)                       T1: s1 (writes 1)
  T2: s2 (writes 2)                      T2: s2 (writes 1) <-- overwrites T1
```

When analyzing race conditions, we might be tempted to enumerate the different possible interleavings.
While it seems reasonable for this example, this quickly becomes impractical because of the combinatorial explosion for larger number of threads with more steps. (Please see the CDER chapter for more details.)

To appreciate this combinatorial explosion, let’s count the possible interleavings for the case of $k$ threads with $n$ steps each. We recall the binomial coefficient "$i$ choose $j$", written $C(i, j)$, defined as

$$
C(i, j) = \frac{i!}{j!(i-j)!} \quad \text{for } 0 \leq j \leq i
$$

In our case, there are $kn$ steps, of which the first thread chooses $n$; there are $C(kn, n)$ possibilities for this.
This leaves $(k-1)n$ steps, of which the second thread chooses $n$, and so on.
At the end, there are $n$ steps left, which are the only choice for the last thread.
The total number of interleavings is the product of choices across all $k$ threads. Expanding each binomial coefficient produces a telescoping product in which the second factor in each denominator cancels the next numerator, and $0! = 1$ in the final term:

$$
\begin{aligned}
N(k, n)
  &= C(kn, n) \cdot C((k-1)n, n) \cdots C(2n, n) \cdot C(n, n) \\
  &= \frac{(kn)!}{n!\,((k-1)n)!} \cdot \frac{((k-1)n)!}{n!\,((k-2)n)!} \cdots \frac{n!}{n!\,0!} \\
  &= \frac{(kn)!}{(n!)^k}
\end{aligned}
$$

As the number of threads and/or their number of steps grow beyond two, the number of interleavings gets very large:

| Steps per thread ($n$) | $k = 2$ threads | $k = 3$ threads | $k = 4$ threads |
|---|---|---|---|
| $n = 2$ | 6 | 90 | 2,520 |
| $n = 3$ | 20 | 1,680 | 369,600 |
| $n = 4$ | 70 | 34,650 | 63,063,000 |

Therefore, we cannot attempt to comprehend, let alone enumerate, all possible interleavings. Instead, we need to think in terms of constraints, e.g., f1 always happens before s1, and f2 always happens before s2.

This combinatorial explosion is known as the *state-space explosion problem* — the fundamental reason that exhaustive testing of concurrent programs is infeasible even for small numbers of threads and steps. It motivates the use of *model checking* tools (such as TLA+, SPIN, or Java Pathfinder) that can systematically explore the state space without exhaustive enumeration, and *type-based approaches* (such as Rust's ownership system) that statically rule out data races.

Once we make each thread's fetch-and-store atomic, however, the number of interleavings shrinks dramatically to $k!$.

:::{important}
**Interpreting interleaving counts**

Keep three caveats in mind when reasoning about concurrent schedules:

- **Execution model:** The formula counts interleavings of atomic single steps under *sequential consistency*; real CPUs and compilers can also reorder unsynchronized memory operations unless prevented by a memory model (such as the Java Memory Model).
- **Schedules vs. reachable states:** An interleaving count is an upper bound on distinct outcomes—different schedules can end in the same state (for example, `f1, s1, f2, s2` and `f2, s2, f1, s1` both yield `2`).
- **Verification limits:** Because testing explores only a tiny fraction of possible schedules, reliable concurrent design relies on clear invariants, confinement or immutability, model checking, and static type guarantees rather than ad-hoc retries.
:::

## Dealing with shared state

One of the main challenges of concurrent programming is dealing with shared mutable state. Several complementary strategies exist:

- **Mutual exclusion (locking):** protect shared state with a lock so that only one thread accesses it at a time (`synchronized` blocks or `ReentrantLock`). The risk is *deadlock* if two threads each hold a lock the other needs.
- **Lock-free atomic updates over immutable values:** store an immutable value in an `AtomicReference` and apply pure state transitions with compare-and-swap (`updateAndGet`).
- **Confinement (single ownership):** ensure that mutable state is never shared between threads in the first place. A single thread owns the state and receives messages through a bounded queue—the same core idea behind the actor model.
- **Immutability:** use data structures that cannot be modified after creation. Immutable values can be shared freely across threads without synchronization, directly extending chapter [](40-functional.md).
- **Single-threaded UI rule:** GUI frameworks (Android, Swing, JavaFX) confine all UI mutations to a dedicated *UI thread*; background workers post results back via framework dispatchers.

### Worked example: concurrent producers sharing the sliding window

Suppose two independent producer threads feed words into a shared sliding window of capacity `3` (continuing the [shared sliding-window specification](#sliding-window-specification) from chapter [](20-imperative.md)). If both threads mutate a plain `mutable.Queue` without coordination, concurrent `size` checks, `dequeue`, and `enqueue` calls can interleave—losing words, exceeding `capacity`, or corrupting internal links.

```text
  Shared-memory locking                  Single-owner confinement
  ---------------------                  ------------------------
  Producer 1 ---\                        Producer 1 ---\
                 +-> [ lock | Queue ]                   +-> [ Bounded Queue ]
  Producer 2 ---/     (mutual exclusion) Producer 2 ---/         |
                                                                 v
                                                           Consumer thread
                                                         (sole window owner)
```

Below are three contrasting Scala 3.9.0 LTS solutions using only the standard library and `java.util.concurrent`:

#### Strategy 1: Mutual exclusion with immutable snapshots

Protect the mutable queue with a monitor lock (`synchronized`) and return an immutable `Vector[String]` snapshot before releasing the lock so callers cannot observe later mutations:

```scala
import scala.collection.mutable

/** Thread-safe sliding window protected by an internal monitor lock. */
final class SynchronizedWindow(capacity: Int):
  require(capacity > 0, "window capacity must be positive")
  private val queue = mutable.Queue.empty[String]

  /** Appends a word under mutual exclusion and returns an immutable snapshot. */
  def push(word: String): Vector[String] = synchronized:
    if queue.size == capacity then
      val _ = queue.dequeue()
    val _ = queue.enqueue(word)
    queue.toVector
```

#### Strategy 2: Lock-free immutable state with `AtomicReference`

Reusing the pure transition from chapter [](40-functional.md), we hold an immutable `Vector[String]` inside an `AtomicReference`. If two producers race, compare-and-swap retries the pure function safely without holding a lock:

```scala
import java.util.concurrent.atomic.AtomicReference

/** Lock-free sliding window built on an atomic reference to an immutable Vector. */
final class AtomicWindow(capacity: Int):
  require(capacity > 0, "window capacity must be positive")
  private val state = AtomicReference(Vector.empty[String])

  /** Atomically advances the window and returns the new immutable snapshot. */
  def push(word: String): Vector[String] =
    state.updateAndGet(w => (w.nn :+ word).takeRight(capacity)).nn
```

#### Strategy 3: Single-owner confinement with a bounded queue

Instead of sharing the window at all, producers submit `Some(word)` into a bounded `LinkedBlockingQueue[Option[String]]` and a single consumer thread owns the window exclusively. A full queue naturally applies **backpressure** (producers block until the consumer catches up), and sending `None` provides explicit, graceful **cancellation**:

```scala
import java.util.concurrent.LinkedBlockingQueue

/** Single-owner consumer reading words from a bounded queue until None arrives. */
def runWindowConsumer(
  capacity: Int,
  inbox: LinkedBlockingQueue[Option[String]],
  onSnapshot: Vector[String] => Unit
): Unit =
  require(capacity > 0, "window capacity must be positive")
  var window = Vector.empty[String]
  var running = true
  while running do
    inbox.take().nn match
      case Some(word) =>
        window = (window :+ word).takeRight(capacity)
        onSnapshot(window)
      case None =>
        running = false
```

Notice that `window` is never touched by any other thread, so no lock is needed around the state transition itself.

## (Conflicting) design forces

Concurrent designs must balance four competing nonfunctional requirements:

- **Safety (correctness / thread safety):** Nothing bad ever happens—invariants hold across all interleavings (no lost updates, no torn snapshots, no data races).
- **Liveness (deadlock & livelock freedom):** Something good eventually happens—threads do not stall forever waiting on one another. Deadlock arises when threads form a circular wait-for cycle:

  ```text
     Thread 1 ---- holds ----> Lock A
        ^                        |
        |                        |
     waits for               waits for
        |                        |
        |                        v
      Lock B <---- holds ---- Thread 2
  ```

  Imposing a global lock acquisition order breaks the cycle. The classic [dining philosophers problem](https://en.wikipedia.org/wiki/Dining_philosophers_problem) illustrates this trade-off (see the [interactive demo](https://nlp.nd.edu/justin/dining/interactiveExplanation.php) and [`DiningPhilosophers.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/DiningPhilosophers.scala) in `concurrency-scala`, which can deadlock by design).
- **Fairness & starvation freedom:** Every runnable activity eventually makes progress rather than being indefinitely bypassed by faster or higher-priority peers.
- **Performance:** Maximizing *throughput* (work per second), minimizing *latency* (time per request), and bounding *jitter* (latency variance) often pull against coarse locking and excessive synchronization.

Type and memory safety do not imply concurrency safety. A race-free program can still deadlock, and a deadlock-free program can still starve some requests. Making progress is also different from meeting a deadline. Under sustained load, long queues, lock contention, or excessive context switching can make a correct program miss its latency target. More workers need not help: a bounded worker pool does not bound its queue. When measuring a design, report throughput and latency alongside queue depth and time spent waiting, not just CPU utilization. See the runtime failure categories in chapter [](50-representationinterpretation.md).

(specific-concurrency-mechanisms)=
## Specific concurrency mechanisms

On the JVM and in Scala 3.9.0 LTS, concurrency mechanisms span low-level OS threads up to high-level composable abstractions:

### Foundational JVM & Scala standard-library primitives

- **Threads, monitors, and `java.util.concurrent`:** Low-level `Thread` objects, `synchronized` monitors, locks, atomic variables (`AtomicInteger`, `AtomicReference`), thread-safe queues (`LinkedBlockingQueue`), and executor pools ([`java.util.concurrent` API](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/package-summary.html)). Java 21+ also adds **virtual threads** (`Executors.newVirtualThreadPerTaskExecutor()`), which make blocking I/O lightweight without manual callback pyramids.
- **[Scala parallel collections](https://docs.scala-lang.org/overviews/parallel-collections/overview.html):** Data-parallel operations (`par.map`, `par.fold`) for CPU-bound work over associative, pure operations.
- **[Scala `Future` and `Promise`](https://docs.scala-lang.org/overviews/core/futures.html):** Standard-library abstractions for asynchronous values. A `Future[A]` represents a read-only handle to a result that may succeed or fail later; a `Promise[A]` is the writable handle that completes it once.

```scala
import scala.concurrent.{ExecutionContext, Future, Promise}

/** Runs two independent computations concurrently and combines their results. */
def combinedCount(
  left: => Int,
  right: => Int
)(using ExecutionContext): Future[Int] =
  // Start both futures before the for-comprehension so they overlap in time.
  val f1 = Future(left)
  val f2 = Future(right)
  for
    a <- f1
    b <- f2
  yield a + b

/** Creates a one-shot completion signal using a Promise/Future pair. */
def newSignal(): (Promise[String], Future[String]) =
  val p = Promise[String]()
  (p, p.future)
```

Notice the subtle trap: creating `Future(left)` and `Future(right)` *inside* the `for`-comprehension would start `right` only after `left` finishes, turning concurrent work into sequential execution.

For a hands-on experiment with concurrent HTTP requests, see [playws-explorations-scala](https://github.com/lucproglangcourse/playws-explorations-scala), where `WebServiceClient` launches concurrent web requests from `sbt console` so you can observe non-blocking progress and inspect `Option[Try[...]]` completion states (`None`, `Some(Success(...))`, `Some(Failure(...))`).

### Higher-level models and modern Scala 3 ecosystem

- **The [actor model](https://en.wikipedia.org/wiki/Actor_model):** Models concurrency as isolated actors communicating exclusively via asynchronous messages—a conceptual generalization of the single-owner queue pattern above, independent of any specific framework (implemented on the JVM by libraries such as Apache Pekko or Akka).
- **Structured concurrency & effect systems:** Plain `Future` values run eagerly upon creation and do not provide built-in cancellation or backpressure. Modern open-source Scala 3 libraries address these gaps:
  - **[Cats Effect](https://typelevel.org/cats-effect/) and [FS2](https://fs2.io/):** Purely functional structured concurrency (`IO`, fibers, resource safety) and pull-based, backpressured streaming.
  - **[ZIO](https://zio.dev/):** Typed-error functional effect system with structured fibers, scopes, and streams.
  - **[Ox](https://ox.softwaremill.com/):** Direct-style structured concurrency and channels built on Scala 3 and Java 21+ virtual threads.
- **[Software transactional memory (STM)](https://en.wikipedia.org/wiki/Software_transactional_memory):** Optimistic, composable memory transactions avoiding explicit lock ordering.

:::{tip} NFR Scorecard
For the shared-state and coordination techniques in this chapter:

- **Testability — Challenging.** A run samples only some interleavings; test invariants and coordinate schedules for the cases that matter.
- **Reliability — Conditional.** Synchronization can protect invariants; type and memory safety alone do not rule out deadlock or starvation.
- **Maintainability — Conditional.** A clear owner or lock protocol localizes reasoning; scattered synchronization obscures it.
- **Constant-space scalability — Conditional.** Bounded workers do not bound queued work. Limit queues and in-flight work, and decide how to respond to overload.
:::

## Practice

1. **Observe lost updates empirically.** Run `UnsafeCounterHistogram` in [concurrency-scala](https://github.com/lucproglangcourse/concurrency-scala) with `--workers 4 --increments 10 --trials 1000` (with `--sleep 0` and `--sleep 1`). Compare the observed histogram with the interleaving formula $\frac{(kn)!}{(n!)^k}$ and explain why the number of distinct outcomes is much smaller than the number of schedules.
2. **Test the concurrent sliding window.** Write a deterministic MUnit test (using `CountDownLatch`, without `Thread.sleep`) that drives four producer threads against both `SynchronizedWindow` and `AtomicWindow`, asserting that no updates are lost and every emitted snapshot has size at most `capacity`.
3. **Spot sequential execution in `Future` comprehensions.** Rewrite `combinedCount` so `Future(left)` and `Future(right)` are created *inside* the `for`-comprehension, then test it with a 2-thread `CountDownLatch` barrier. Explain why the barrier deadlocks when the futures are started sequentially.
4. **Break a deadlock cycle.** Inspect [`DiningPhilosophers.scala`](https://github.com/lucproglangcourse/concurrency-scala/blob/main/src/main/scala/DiningPhilosophers.scala) and propose a lock-ordering rule (using fork indices) that eliminates the circular wait-for cycle.

5. **Diagnose low useful throughput.** A service uses nearly all available CPU but finishes few requests. Give three plausible causes and, for each, name one measurement that would help distinguish it from the others.

## Where we go next

The concurrent programming paradigm coordinates multiple overlapping activities. Regardless of mechanism, the same core tensions recur: safety versus liveness, shared state versus confinement, and eager asynchronous execution versus explicit cancellation and backpressure.

| Mechanism | Shared mutable state? | Backpressure / cancellation | Best suited for |
|---|---|---|---|
| `synchronized` / locks | Yes (protected) | Manual | Small, local critical sections |
| `AtomicReference` + pure transition | No (immutable value) | Lock-free retries | Contended single-value state updates |
| Bounded queue + single owner | No (confined) | Built-in via queue + sentinel | Producer–consumer pipelines, isolated state |
| `Future` / `Promise` | Avoided via values | Limited (eager, no built-in cancel) | Independent async tasks & I/O composition |
| Structured concurrency (Cats Effect / ZIO / Ox) | Avoided / confined | Built-in scopes & streams | Production services, cancelable workflows |

Having explored imperative, object-oriented, functional, and concurrent computation, we turn in chapter [](70-logic.md) to a radically different declarative model: **logic programming**, where we state *what relations hold* and let unification and backtracking search for solutions.

## Further reading

- **Konstantin Läufer and George K. Thiruvathukal, [*CDER book chapter on concurrency* (2017)](https://arxiv.org/abs/1705.02899).** Pedagogical treatment of concurrency, nondeterminism, and interleaving counts.
- **Companion Scala 3.9.0 repositories:** **[concurrency-scala](https://github.com/lucproglangcourse/concurrency-scala)** and **[playws-explorations-scala](https://github.com/lucproglangcourse/playws-explorations-scala).** Runnable course examples for threads, race conditions, dining philosophers, and concurrent HTTP futures.
- **Brian Goetz et al., [*Java Concurrency in Practice* (Addison-Wesley, 2006)](https://jcip.net/).** Classic reference on JVM thread safety, confinement, and the Java Memory Model.
- **Doug Lea, [*Concurrent Programming in Java* (2nd ed., Addison-Wesley, 1999)](http://gee.cs.oswego.edu/dl/cpj).** Design principles behind `java.util.concurrent`.
- **George K. Thiruvathukal and Thomas W. Christopher, [*High-Performance Java Platform Computing*](https://github.com/loyolachicagocode/hpjpc-source-java).** Patterns for parallel and concurrent JVM programming.
- **George K. Thiruvathukal, [*Distributed Systems Lecture Notes: Concurrency and Threads*](https://ds.cs.luc.edu/concurrency/concurrency.html).** Companion Loyola lecture notes on threads and coordination.
- **Software Engineering Radio, Concurrency episodes:** [Episode 12 (pt. 1)](https://se-radio.net/2006/04/episode-12-concurrency-pt-1/), [Episode 19 (pt. 2)](https://se-radio.net/2006/06/episode-19-concurrency-pt-2/), [Episode 29 (pt. 3)](https://se-radio.net/2006/09/episode-29-concurrency-pt-3/), and [Episode 348 with Riccardo Terrell](https://se-radio.net/2018/12/se-radio-episode-348-riccardo-terrell-on-concurrency/).
- **[Asynchronous programming video](https://www.youtube.com/watch?v=UKjcJ13bD3s).** Visual walkthrough of asynchronous execution models.

---
term: Executor framework (ExecutorService)
sort: executor framework
---
`ExecutorService` decouples submitting a task from how and when it actually runs, backed by a pool of worker threads instead of a raw `new Thread()` per task — creating an unbounded number of OS threads is expensive and can exhaust the process, so the pool caps and reuses them. A submitted `Runnable` or `Callable` returns a `Future` representing the eventual result, which the caller can poll, block on, or cancel. Since Java 21, `Executors.newVirtualThreadPerTaskExecutor()` runs each task on its own [virtual thread](#virtual-threads) instead of a pooled platform thread, which is largely what Spring Boot's virtual-threads support is built on.

```java
ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> result = pool.submit(() -> computeSomething());
int value = result.get(); // blocks until the task finishes
pool.shutdown();
```

---
term: "@Async exception handling"
sort: async exception handling
---
An exception thrown inside a `void`-returning `@Async` method has nowhere to propagate to — there's no caller left waiting for it — so by default it's simply logged by an `AsyncUncaughtExceptionHandler` and otherwise swallowed, which surprises people expecting it to bubble up like a normal exception. Returning a `Future` or `CompletableFuture` instead gives the exception somewhere to go: it's captured on the future and surfaces when the caller calls `.get()` or chains `.exceptionally(...)`.

```java
@Async
void fireAndForget() {
    throw new RuntimeException("lost forever"); // logged by AsyncUncaughtExceptionHandler, not rethrown
}

@Async
CompletableFuture<Void> withResult() {
    throw new RuntimeException("captured"); // surfaces via future.exceptionally(...) or .get()
}
```

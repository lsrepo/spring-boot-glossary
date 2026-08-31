---
term: CompletableFuture
sort: completablefuture
---
A plain `Future` can only be polled or blocked on; `CompletableFuture` adds a way to chain what happens next — `thenApply`, `thenCompose`, `exceptionally` — so asynchronous steps compose without a thread having to sit and wait between them. It represents a value that will exist eventually, and letting one async call kick off another through `thenCompose` (rather than blocking with `.get()` in between) is what actually keeps the whole chain non-blocking.

```java
CompletableFuture.supplyAsync(() -> fetchUser(id))
        .thenApply(User::getEmail)
        .thenCompose(email -> sendWelcomeEmail(email)) // chains the next async step, no blocking
        .exceptionally(ex -> { log.error("failed", ex); return null; });
```

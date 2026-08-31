---
term: ThreadLocal context propagation
sort: threadlocal context propagation
---
Spring stores several kinds of "current request" state — the authenticated user in `SecurityContextHolder`, the current HTTP request in `RequestContextHolder` — in a `ThreadLocal`, so any code running on that thread can read it without it being passed as a parameter everywhere. The trade-off surfaces the moment work hops to a different thread: an `@Async` method, a reactive operator running on another event-loop thread, or manually spawning a thread all lose that context unless it's explicitly propagated, which is a frequent source of "why is the current user null here" bugs.

```java
@Async
void sendNotification() {
    // SecurityContextHolder.getContext() here is often EMPTY —
    // this runs on a different thread than the one that had the security context set
}
```

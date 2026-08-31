---
term: Reactive vs. servlet stack (WebFlux vs. Spring MVC)
sort: reactive vs servlet stack
---
Spring MVC runs on the servlet stack's thread-per-request model — one thread is blocked for the full duration of each request, including any time spent waiting on a database or downstream call — while Spring WebFlux runs on a small event loop that never blocks, letting a handful of threads serve thousands of concurrent requests. The trade-off is complexity: WebFlux only pays off when the whole chain is non-blocking end to end, since a reactive controller calling a blocking JDBC repository adds overhead without removing the bottleneck. Since Spring Boot 3.2, [virtual threads](#virtual-threads) offer a third option — ordinary blocking MVC code that scales like WebFlux without being rewritten reactively.

```java
// Spring MVC: this thread blocks until the row comes back
@GetMapping("/orders/{id}")
Order get(@PathVariable Long id) {
    return repository.findById(id).orElseThrow();
}

// WebFlux: the thread is freed immediately; a callback resumes the response later
@GetMapping("/orders/{id}")
Mono<Order> get(@PathVariable Long id) {
    return repository.findById(id);
}
```

---
term: WebClient
sort: webclient
---
`WebClient` is Spring's non-blocking, reactive HTTP client, built to compose with WebFlux's `Mono`/`Flux` types and never block a thread waiting on a response. It replaces `RestTemplate`, which Spring has put in maintenance mode in favor of `WebClient` and `RestClient` (a synchronous, blocking-friendly wrapper over the same non-blocking core, added in Spring 6.1) — the choice between the two follows the same trade-off as the [reactive vs. servlet stack](#reactive-vs-servlet) generally: `WebClient` inside reactive pipelines, `RestClient` inside ordinary blocking Spring MVC code.

```java
WebClient client = WebClient.create("https://api.example.com");

Mono<Order> order = client.get()
        .uri("/orders/{id}", orderId)
        .retrieve()
        .bodyToMono(Order.class);
```

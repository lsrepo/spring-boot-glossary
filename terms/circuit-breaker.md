---
term: Circuit breaker (Resilience4j)
---
A circuit breaker wraps a call to a potentially failing downstream service and stops calling it entirely once failures cross a threshold, "opening" the circuit and failing fast (often to a fallback) instead of letting every caller keep piling up slow, doomed requests against a service that's already struggling. After a cooldown it moves to "half-open," letting a trickle of requests through to test recovery before fully closing the circuit again. Resilience4j is the standard library for this in Spring Boot, replacing the now-archived Netflix Hystrix.

```java
@CircuitBreaker(name = "inventoryService", fallbackMethod = "fallback")
Stock checkStock(String sku) {
    return inventoryClient.getStock(sku);
}

Stock fallback(String sku, Throwable t) {
    return Stock.unknown(); // called instead, once the circuit is open
}
```

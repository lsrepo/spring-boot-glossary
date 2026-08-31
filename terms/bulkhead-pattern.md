---
term: Bulkhead pattern
---
Named after a ship's watertight compartments, a bulkhead isolates the resources (usually a thread pool) used to call one downstream dependency from every other dependency, so one slow or failing service can't exhaust the resources every other call also depends on — without it, a single hung dependency can starve every thread in a shared pool and take the whole application down with it, not just the calls that actually depend on the failing service. It's commonly paired with a [circuit breaker](#circuit-breaker): the bulkhead limits concurrent load per dependency, and the breaker stops calling one that's already failing.

```java
@Bulkhead(name = "inventoryService", type = Bulkhead.Type.THREADPOOL)
CompletableFuture<Stock> checkStock(String sku) {
    return CompletableFuture.supplyAsync(() -> inventoryClient.getStock(sku));
    // runs in a pool dedicated to inventoryService — can't be starved by a slow paymentService call
}
```

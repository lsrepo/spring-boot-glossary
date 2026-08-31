---
term: Micrometer metrics (Counter, Timer, Gauge)
sort: micrometer metrics
---
Micrometer is a vendor-neutral metrics facade — the "SLF4J for metrics" — that Spring Boot [Actuator](#actuator) uses so application code records metrics once and can ship them to Prometheus, Datadog, or CloudWatch just by swapping a dependency, with no code changes. A `Counter` only ever goes up (requests served, errors thrown); a `Gauge` reports a value that can go up or down (active connections, queue size); a `Timer` records both the count and duration distribution of an operation, which is what backs the auto-generated HTTP request latency metrics.

```java
@Autowired MeterRegistry registry;

Counter ordersPlaced = registry.counter("orders.placed");
ordersPlaced.increment(); // recorded regardless of which monitoring backend is actually configured
```

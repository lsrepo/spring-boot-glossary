---
term: Monolith vs. microservices
sort: monolith vs microservices
---
A monolith ships and scales as one deployable unit — simpler to develop, test, and debug, since everything runs in one process with no network calls between components. Microservices split that unit into independently deployable services, trading that simplicity for independent scaling and deployment, at the cost of network latency, distributed failure modes, and much heavier operational overhead (service discovery, distributed tracing, eventual consistency). Spring Boot itself is architecture-agnostic; Spring Cloud adds the pieces — discovery, config, circuit breakers — needed once you do split up. Most teams are better served starting with a monolith (or a "modular monolith" with clean internal boundaries) and only extracting services once a real scaling or team-ownership problem shows up.

```java
// A modular monolith: separate packages with enforced boundaries,
// but still one deployable JAR — no network hop between "services".
com.example.orders.OrderService;
com.example.inventory.InventoryService; // called in-process, not over HTTP
```

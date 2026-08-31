---
term: Layered architecture (Controller-Service-Repository)
sort: layered architecture
---
The Controller-Service-Repository split is the default way Spring web applications separate concerns: controllers translate HTTP in and out, services hold business logic and transaction boundaries, and repositories talk to storage — each layer only calls the one below it. It isn't enforced by the framework and isn't the only valid structure (hexagonal and package-by-feature are common alternatives), but it's the pattern nearly every Spring tutorial defaults to because it maps cleanly onto Spring's stereotype [annotations](#annotation) and keeps each class's job — and its tests — narrow.

```java
@RestController
class OrderController {
    private final OrderService service; // delegates, doesn't decide

    @PostMapping("/orders")
    Order create(@RequestBody OrderRequest request) {
        return service.placeOrder(request);
    }
}
```

---
term: CQRS (Command Query Responsibility Segregation)
sort: cqrs
---
CQRS splits the model used to change data (commands) from the model used to read it (queries), rather than one class handling both — the write side can stay strict and normalized for correctness while the read side is shaped, denormalized, or even stored differently to make the specific queries an application needs fast. It adds real complexity (often two data stores that must be kept in sync), so it earns its cost mainly in systems with very different read and write demands, not as a default architecture for typical CRUD.

```java
// Write side: strict, normalized, validated
interface PlaceOrderCommand { void handle(PlaceOrder cmd); }

// Read side: shaped exactly for the UI, potentially a different data store
interface OrderSummaryQuery { List<OrderSummary> recentOrders(Long customerId); }
```

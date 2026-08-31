---
term: Event sourcing
---
Instead of storing only an entity's current state, event sourcing stores every state-changing event that ever happened to it — `OrderPlaced`, `OrderShipped`, `OrderCancelled` — and derives the current state by replaying them in order. This gives a complete, tamper-evident audit trail and the ability to reconstruct what the state looked like at any point in time for free, at the cost of real complexity: querying "current state" now requires either replaying history on every read or maintaining a separate materialized projection (commonly paired with [CQRS](#cqrs)) that has to be kept consistent with the event log.

```java
record OrderPlaced(Long orderId, BigDecimal total) {}
record OrderShipped(Long orderId) {}

Order rebuildState(List<Object> events) {
    Order order = Order.empty();
    for (Object event : events) order = order.apply(event); // current state = fold over full history
    return order;
}
```

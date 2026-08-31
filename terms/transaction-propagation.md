---
term: Transaction propagation
---
Propagation decides what a `@Transactional` method does when it's called from inside another transaction. The default, `REQUIRED`, joins the caller's transaction so both share one commit/rollback outcome — if either fails, both roll back. `REQUIRES_NEW` suspends the caller's transaction and starts an independent one, so the inner unit can commit (e.g. an audit log) even if the outer one later rolls back. Propagation only takes effect through Spring's [proxy](#proxy), so it has no effect when a `@Transactional` method calls another `@Transactional` method on `this` directly.

```java
@Transactional // REQUIRED (default): joins the caller's transaction
public void placeOrder(Order order) {
    orderRepository.save(order);
    auditLogService.record(order); // rolls back together with the order if this fails
}

@Transactional(propagation = Propagation.REQUIRES_NEW)
public void record(Order order) {
    // commits independently, even if placeOrder() later rolls back
}
```

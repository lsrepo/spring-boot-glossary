---
term: Saga pattern
---
A saga coordinates a multi-step business transaction that spans several [microservices](#monolith-vs-microservices) — each with its own database — where a normal ACID transaction can't reach across service boundaries. Each step has a matching compensating action; if step three of five fails, the saga runs the compensations for steps one and two in reverse to undo their effects, trading the all-or-nothing guarantee of a database transaction for eventual consistency across services instead.

```java
// If reserveInventory() fails, the compensation undoes chargePayment() —
// no distributed transaction ties these two services together
void placeOrder(Order order) {
    chargePayment(order);
    try {
        reserveInventory(order);
    } catch (Exception e) {
        refundPayment(order); // compensating action, not a database rollback
    }
}
```

---
term: Entity state (transient, managed, detached, removed)
sort: entity state
---
A JPA entity moves through four states: **transient** — a plain `new Order()`, not yet known to JPA at all; **managed** — tracked by the [persistence context](#persistence-context) after `persist()` or a `find()`, with changes auto-flushed; **detached** — was managed once, but the persistence context that tracked it has since closed, so further changes are silently ignored; and **removed** — scheduled for deletion at the next flush. Calling a setter on a detached entity is a common bug that compiles and runs without error but simply never reaches the database, because nothing is watching it anymore.

```java
Order order = entityManager.find(Order.class, id); // managed
entityManager.close();
order.setStatus("SHIPPED"); // order is now detached — this change is silently lost
```

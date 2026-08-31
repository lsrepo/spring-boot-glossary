---
term: Persistence context / EntityManager
sort: persistence context
---
The persistence context is a first-level cache of managed entities that an `EntityManager` tracks for the duration of one [transaction](#transaction-propagation): loading the same row twice within it returns the identical Java object both times, and any change to a managed entity's fields is automatically detected and flushed as an `UPDATE` at commit — without an explicit `save()` call — a mechanism called "dirty checking." This is also why calling a setter on an entity outside a transaction (or after the persistence context has closed) has no effect on the database at all; the change simply has nothing tracking or flushing it.

```java
@Transactional
void updatePrice(Long orderId, BigDecimal newPrice) {
    Order order = entityManager.find(Order.class, orderId); // now managed by the persistence context
    order.setPrice(newPrice); // no explicit save() — dirty checking flushes this at commit
}
```

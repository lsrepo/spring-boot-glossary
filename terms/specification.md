---
term: Specification (dynamic queries)
---
A `Specification<T>` builds a JPA query programmatically out of composable predicates, for cases where the set of filters isn't known until runtime — a search form with a dozen optional fields would otherwise need a combinatorial explosion of [derived query method](#spring-data-repository) names. Specifications combine with `.and()`/`.or()`, so a query is assembled only from the filters actually supplied, instead of one giant method covering every possible combination.

```java
Specification<Order> hasStatus(String status) =
    (root, query, cb) -> status == null ? null : cb.equal(root.get("status"), status);

Specification<Order> spec = hasStatus(status).and(hasCustomerId(customerId));
List<Order> orders = orderRepository.findAll(spec); // only the non-null filters are applied
```

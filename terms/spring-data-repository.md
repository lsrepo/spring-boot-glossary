---
term: Spring Data repository (derived query methods)
sort: spring data repository
---
A Spring Data repository is an interface — extending `JpaRepository` or `CrudRepository` — that gets a working implementation generated for it at startup, with no class ever written by hand. Beyond the inherited CRUD methods, naming a method `findByLastNameAndActiveTrue` is enough for Spring Data to parse the name and generate the matching query, though anything more complex than a few conditions is usually clearer as an explicit `@Query`.

```java
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatusAndCustomerId(String status, Long customerId);

    @Query("select o from Order o where o.total > :minTotal")
    List<Order> findExpensiveOrders(@Param("minTotal") BigDecimal minTotal);
}
```

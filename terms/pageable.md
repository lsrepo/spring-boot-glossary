---
term: Pageable / pagination and sorting
sort: pageable
---
Adding a `Pageable` parameter to a [Spring Data repository](#spring-data-repository) method automatically adds paging and sorting to a query, with Spring Boot binding it from request parameters like `?page=0&size=20&sort=name,desc` with no extra code. The method's return type flips from `List<T>` to `Page<T>`, which carries the page's content plus metadata — total elements, total pages, whether a next page exists — that a `List` alone can't express.

```java
public interface OrderRepository extends JpaRepository<Order, Long> {
    Page<Order> findByStatus(String status, Pageable pageable);
}

// GET /orders?status=SHIPPED&page=0&size=20&sort=createdAt,desc
Page<Order> page = orderRepository.findByStatus("SHIPPED", pageable);
```

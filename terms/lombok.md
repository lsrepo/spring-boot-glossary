---
term: Lombok (@Data, @Builder)
sort: lombok
---
Lombok generates boilerplate — getters, setters, constructors, `equals()`/`hashCode()`, a fluent builder — at compile time via annotation processing, so the source file stays short while the compiled class still has all the usual methods. It predates [records](#records), which now cover the same ground for simple immutable data natively, with no extra build-tool plugin or IDE integration required — which is why new code increasingly reaches for a record instead of `@Data`, reserving Lombok for mutable classes or builders that records can't express.

```java
@Data // generates getters, setters, equals(), hashCode(), toString() — none written by hand
@Builder
class Order {
    Long id;
    BigDecimal total;
}

Order order = Order.builder().id(1L).total(BigDecimal.TEN).build();
```

---
term: Bean Validation (@Valid)
sort: bean validation
---
Bean Validation (Jakarta Validation, implemented by Hibernate Validator) lets you declare constraints like `@NotNull` or `@Size` directly on a class's fields, and `@Valid` on a controller parameter tells Spring to check every constraint before the method body runs — a failure throws `MethodArgumentNotValidException` rather than the request ever reaching your code. It moves basic input validation out of imperative `if` checks and into declarative metadata that also documents the contract for anyone reading the class.

```java
public record CreateOrderRequest(
    @NotNull Long customerId,
    @Min(1) int quantity
) {}

@PostMapping("/orders")
Order create(@Valid @RequestBody CreateOrderRequest request) {
    // only reached if both constraints pass
}
```

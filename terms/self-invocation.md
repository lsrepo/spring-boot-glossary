---
term: Self-invocation problem
---
Spring's [proxy](#proxy)-based AOP only intercepts calls that arrive from outside a bean — when a method calls another method on `this` directly, the call never passes back through the proxy, so `@Transactional`, `@Cacheable`, `@Async`, and every other proxy-based annotation silently does nothing on that inner call. It's one of the most common "why isn't my annotation working" bugs in Spring, and the usual fixes are moving the inner method to a separate bean, injecting the bean into itself, or switching to AspectJ compile-time weaving, which doesn't rely on a proxy at all.

```java
@Service
public class OrderService {

    public void placeOrder(Order order) {
        save(order); // calls "this.save(...)" directly — the @Transactional proxy is bypassed
    }

    @Transactional
    public void save(Order order) { /* runs with NO transaction when called from placeOrder() */ }
}
```

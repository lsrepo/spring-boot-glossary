---
term: Dependency injection (DI)
sort: dependency injection
---
Dependency injection is a pattern where an object receives its collaborators from an external source instead of creating them itself, most commonly through [constructor injection](#constructor-injection). It's the concrete technique Spring uses to implement [inversion of control](#inversion-of-control): a class declares what it needs, and the [container](#application-context) decides how to satisfy it.

```java
public class OrderService {
    private final PaymentClient paymentClient;

    OrderService(PaymentClient paymentClient) {
        this.paymentClient = paymentClient; // injected, not "new PaymentClient()"
    }
}
```

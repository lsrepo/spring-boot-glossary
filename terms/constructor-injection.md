---
term: Constructor injection
---
Constructor injection supplies a [bean](#bean)'s dependencies as arguments to its constructor, rather than through field or setter assignment. Spring favors it because it produces immutable, fully-initialized objects and makes required dependencies explicit; since Spring 4.3, a class with a single constructor doesn't even need an explicit `@Autowired` annotation.

```java
@Service
public class OrderService {

    private final PaymentClient paymentClient;

    OrderService(PaymentClient paymentClient) {
        this.paymentClient = paymentClient;
    }
}
```

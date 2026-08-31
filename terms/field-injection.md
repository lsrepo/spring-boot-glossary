---
term: Field injection
---
Field injection wires a dependency directly onto a class field using `@Autowired`, skipping the constructor entirely. It looks convenient but is generally discouraged: it hides required dependencies from the class's public API, makes the class impossible to instantiate without a container (or reflection) in tests, and lets circular dependencies slip past Spring silently instead of failing fast at startup. The Spring team recommends [constructor injection](#constructor-injection) instead for anything beyond quick prototypes or test fixtures.

```java
@Service
public class OrderService {

    @Autowired
    private PaymentClient paymentClient; // works, but harder to test and hides the dependency
}
```

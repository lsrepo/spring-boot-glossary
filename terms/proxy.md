---
term: Proxy
---
A proxy is an object Spring generates at runtime that wraps a real [bean](#bean) and intercepts calls to it, used to implement cross-cutting behavior like `@Transactional`, `@Cacheable`, or `@Async` without touching the bean's own code. By default Spring creates a CGLIB subclass proxy for concrete classes or a JDK dynamic proxy for interfaces — which is also why calling an `@Transactional` method from another method within the same class bypasses the proxy and silently skips the behavior.

```java
@Service
public class AccountService {

    @Transactional
    public void transfer(Account from, Account to, BigDecimal amount) {
        // runs inside a transaction managed by a proxy around this bean
    }
}
```

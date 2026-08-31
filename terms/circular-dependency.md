---
term: Circular dependency
---
A circular dependency happens when bean A needs bean B and bean B needs bean A, so neither can finish being constructed before the other. With [constructor injection](#constructor-injection), Spring fails fast at startup instead of guessing — Spring Boot has refused to resolve these silently since version 2.6, since a cycle usually signals that responsibilities weren't split cleanly rather than something to patch around. `@Lazy` can defer one side of the cycle to make it start, but it treats the symptom, not the design issue that created it.

```java
@Service
class OrderService {
    OrderService(@Lazy InvoiceService invoiceService) {
        // defers construction so startup succeeds — doesn't fix the underlying cycle
    }
}
```

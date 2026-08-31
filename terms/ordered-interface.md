---
term: "@Order / Ordered"
sort: order ordered
---
When Spring collects multiple beans of the same type — a list of `HandlerInterceptor`s, a chain of `BeanPostProcessor`s — their relative order usually matters, and by default it's unspecified. `@Order(n)` (or implementing the `Ordered` interface) declares a priority, lower values running first, so behavior like a logging filter always executing before a security filter doesn't depend on incidental bean registration order.

```java
@Component
@Order(1)
class LoggingFilter implements Filter { /* runs before filters with a higher @Order value */ }

@Component
@Order(2)
class AuthFilter implements Filter { /* runs after LoggingFilter */ }
```

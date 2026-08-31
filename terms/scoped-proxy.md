---
term: Scoped proxy
sort: scoped proxy
---
Injecting a `request`- or `session`-scoped bean directly into a singleton is a problem: the singleton is only constructed once, so it would get frozen holding whichever request's instance happened to exist at startup. A scoped proxy solves this by injecting a lightweight stand-in instead — every call through the proxy looks up the real, currently-active instance for the calling thread before delegating — so the singleton behaves as if it holds the narrower-scoped bean directly, without ever caching a stale one.

```java
@Bean
@Scope(value = "request", proxyMode = ScopedProxyMode.TARGET_CLASS)
ShoppingCart shoppingCart() { return new ShoppingCart(); }

@Service // singleton, constructed once — yet always sees the current request's cart
class CheckoutService {
    CheckoutService(ShoppingCart cart) { /* actually holds a proxy, not a fixed instance */ }
}
```

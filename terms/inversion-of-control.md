---
term: Inversion of control (IoC)
sort: inversion of control
---
Inversion of control is the principle of handing decisions about object creation and wiring to a framework instead of a program driving them itself — the framework calls into your code, rather than your code calling into the framework. Spring's [container](#application-context) is an IoC container: it constructs [beans](#bean) and supplies their dependencies via [dependency injection](#dependency-injection), so your classes stay unaware of how or when they're instantiated.

```java
// Without IoC: this class controls its own dependency
class OrderService {
    private final PaymentClient client = new PaymentClient();
}

// With IoC: the container controls it and hands it in
class OrderService {
    OrderService(PaymentClient client) { /* ... */ }
}
```

---
term: var (local variable type inference)
sort: var type inference
---
`var` tells the compiler to infer a local variable's type from its initializer instead of writing it out — it's purely a compile-time convenience, not a dynamic or loosely-typed variable, so the inferred type is fixed forever once assigned and every usual type-checking rule still applies. It only works for local variables with an initializer present (never for fields, method parameters, or return types), and it can quietly hurt readability when the right-hand side doesn't make the type obvious at a glance.

```java
var orders = new ArrayList<Order>(); // inferred as ArrayList<Order>, not Object or "dynamic"
orders.add(new Order());             // fully type-checked, same as writing it out explicitly
```

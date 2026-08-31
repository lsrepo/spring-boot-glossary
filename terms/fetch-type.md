---
term: Fetch type (EAGER vs. LAZY)
sort: fetch type
---
`FetchType.LAZY` defers loading an association until it's actually accessed, issuing a separate query at that point; `FetchType.EAGER` loads it immediately as part of the parent's own query. `@ManyToOne`/`@OneToOne` default to `EAGER` and `@OneToMany`/`@ManyToMany` default to `LAZY`, which surprises people expecting consistency — and lazy loading is exactly the mechanism behind the [N+1 query problem](#n-plus-one): each lazily-loaded collection you touch in a loop fires its own query. Accessing a lazy association after its owning `EntityManager` has closed throws `LazyInitializationException` rather than silently working.

```java
@Entity
class Order {
    @ManyToOne(fetch = FetchType.LAZY) // overrides the EAGER default — loaded only when accessed
    Customer customer;
}
```

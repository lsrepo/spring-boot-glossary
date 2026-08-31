---
term: Entity lifecycle callbacks (@PrePersist, @PostLoad)
sort: entity lifecycle callbacks
---
JPA fires a set of callback annotations at specific points in an entity's persistence lifecycle — `@PrePersist` right before the first `INSERT`, `@PreUpdate` before an `UPDATE`, `@PostLoad` right after an entity is loaded from the database — useful for things like stamping a `createdAt` timestamp without having to remember to set it in application code every time. They're a different mechanism from the general Spring [bean lifecycle](#bean-lifecycle): these fire per entity instance, tied to persistence operations, not to the Spring [container's](#application-context) startup and shutdown.

```java
@Entity
class Order {
    Instant createdAt;

    @PrePersist
    void onCreate() { createdAt = Instant.now(); } // guaranteed to run before every insert
}
```

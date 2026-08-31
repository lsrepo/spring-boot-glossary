---
term: Cascade types
---
A cascade type tells JPA to propagate an operation performed on a parent entity — persist, merge, remove — to its associated child entities automatically, so saving an `Order` can also save its `OrderLine`s without an explicit call for each one. `CascadeType.ALL` is convenient but dangerous on the wrong association: cascading `REMOVE` on a relationship that shouldn't own its children's lifecycle (deleting a `Customer` and silently deleting every `Order` they ever placed) is a classic source of accidental, hard-to-notice data loss.

```java
@Entity
class Order {
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    List<OrderLine> lines; // saving/deleting the Order cascades to every OrderLine
}
```

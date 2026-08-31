---
term: Orphan removal
---
`orphanRemoval = true` deletes a child entity when it's removed from its parent's collection or its reference to the parent is cleared — even if the parent entity itself is never deleted. This is easy to confuse with [`CascadeType.REMOVE`](#cascade-types), which only deletes children when the *parent* is deleted; orphan removal instead reacts to the child being unlinked, which is exactly the behavior you want for a strictly-owned child like an order line that has no meaning detached from its order.

```java
@OneToMany(mappedBy = "order", orphanRemoval = true)
List<OrderLine> lines;

order.getLines().remove(line); // deletes this OrderLine row at flush, even though the Order still exists
```

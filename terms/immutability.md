---
term: Immutability (final fields, defensive copying)
sort: immutability
---
An object is truly immutable when none of its state can change after construction — every field `final`, no setters, and no leaking a reference to an internal mutable field like a `List` or `Date` that a caller could then mutate from outside. Returning a defensive copy (or an unmodifiable wrapper) instead of the field itself closes that hole. Immutable objects are automatically thread-safe with no locking needed, since there's no mutable state for two threads to race over — which is also why [records](#records) and [DTOs](#dto) lean on immutability by default.

```java
final class Order {
    private final List<Item> items;

    Order(List<Item> items) {
        this.items = List.copyOf(items); // defensive copy — caller can't mutate it afterward
    }

    List<Item> items() {
        return items; // already unmodifiable, safe to hand out directly
    }
}
```

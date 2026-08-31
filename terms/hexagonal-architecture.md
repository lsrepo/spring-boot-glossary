---
term: Hexagonal architecture (ports and adapters)
sort: hexagonal architecture
---
Hexagonal architecture isolates business logic behind interfaces ("ports") that the domain defines and owns, with "adapters" — a REST controller, a JPA repository, a message consumer — plugged in from the outside to implement or call them. Unlike the typical [layered architecture](#layered-architecture), the domain doesn't depend on Spring or the database at all, so its rules can be unit-tested as plain objects with no container and swapped onto a different framework or datastore later. The trade-off is upfront cost: extra interfaces and mapping code between each layer, which only pays for itself once business logic is complex enough that isolating and testing it in isolation is worth the ceremony — a simple CRUD service usually isn't.

```java
// Port: defined by the domain, no Spring or JPA import in sight
interface OrderRepository {
    void save(Order order);
}

// Adapter: implements the port, depends on JPA — the domain never sees this class
@Repository
class JpaOrderRepository implements OrderRepository {
    private final OrderJpaEntityRepository jpa;

    public void save(Order order) {
        jpa.save(OrderEntity.from(order));
    }
}
```

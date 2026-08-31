---
term: DTO (Data Transfer Object)
sort: dto
---
A DTO is a plain object shaped for one purpose — carrying data across a boundary, typically an API request or response — kept deliberately separate from a JPA entity, which is shaped for persistence instead. Mapping between the two adds a layer of boilerplate, but it stops database columns and API contracts from being the same thing: an entity's internal fields, lazy associations, and schema changes stay free to evolve without silently breaking every client of the API.

```java
public record OrderResponse(Long id, String status, BigDecimal total) {
    static OrderResponse from(Order entity) {
        return new OrderResponse(entity.getId(), entity.getStatus(), entity.getTotal());
    }
}
```

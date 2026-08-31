---
term: HATEOAS
---
Hypermedia as the Engine of Application State means an API response includes links describing what the client can do *next* — a fetched order includes a `cancel` link only if it's actually still cancellable — instead of the client hardcoding URL patterns and business rules about which transitions are currently valid. Spring HATEOAS provides the types (`EntityModel`, `Link`) to add this to a REST response, though in practice most APIs skip it: it adds real payload and design overhead that only pays off for APIs with genuinely complex, state-dependent workflows.

```java
EntityModel<Order> order = EntityModel.of(orderData);
if (orderData.isCancellable()) {
    order.add(linkTo(methodOn(OrderController.class).cancel(orderData.getId())).withRel("cancel"));
}
```

---
term: Feign client (declarative HTTP client)
sort: feign client
---
A Feign client turns calling another HTTP service into declaring a plain Java interface annotated with `@GetMapping`/`@PostMapping`-style methods — no [`WebClient`](#web-client) or `RestClient` boilerplate to build requests and parse responses by hand. Spring Cloud OpenFeign generates the actual implementation at runtime, wiring in [service discovery](#service-discovery) and load balancing automatically when the URI uses a logical service name instead of a hardcoded host.

```java
@FeignClient(name = "inventory-service")
interface InventoryClient {
    @GetMapping("/stock/{sku}")
    Stock getStock(@PathVariable String sku); // looks like a normal method call, is actually an HTTP request
}
```

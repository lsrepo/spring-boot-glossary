---
term: Content negotiation / HttpMessageConverter
sort: content negotiation
---
Content negotiation is how Spring MVC decides which representation of a response to send — JSON, XML, plain text — based on the client's `Accept` header (or a URL suffix/parameter, if configured). The actual serialization is delegated to an `HttpMessageConverter`, and Spring Boot auto-configures a Jackson-based one for JSON the moment `spring-boot-starter-web` is on the [classpath](#classpath), which is why returning a plain Java object from a `@RestController` method just works without any explicit serialization code.

```java
@GetMapping(value = "/orders/{id}", produces = { "application/json", "application/xml" })
Order get(@PathVariable Long id) {
    return order; // the matching HttpMessageConverter picks the format based on the Accept header
}
```

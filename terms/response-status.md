---
term: "@ResponseStatus"
sort: responsestatus
---
`@ResponseStatus` sets the HTTP status code a controller method or exception should produce declaratively, instead of building a `ResponseEntity` by hand every time. Placed on an exception class, it means simply *throwing* that exception is enough for Spring to translate it into the right status code automatically — a `NotFoundException` annotated `@ResponseStatus(HttpStatus.NOT_FOUND)` needs no [`@ExceptionHandler`](#controller-advice) at all for the basic case.

```java
@ResponseStatus(HttpStatus.NOT_FOUND)
class OrderNotFoundException extends RuntimeException {
    OrderNotFoundException(Long id) { super("Order " + id + " not found"); }
}
// throwing this anywhere in a controller automatically produces a 404 response
```

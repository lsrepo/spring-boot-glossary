---
term: "@RequestParam vs. @PathVariable vs. @RequestBody"
sort: request param path variable request body
---
These three pull incoming data from three different parts of an HTTP request: `@PathVariable` extracts a segment of the URL path itself (`/orders/{id}`), `@RequestParam` reads a query string or form parameter (`?status=shipped`), and `@RequestBody` deserializes the entire request body — typically JSON — into a Java object via an `HttpMessageConverter`. Mixing them up is a common beginner error, since all three can look similar in a method signature but bind to completely different parts of the request.

```java
@GetMapping("/orders/{id}")
Order get(@PathVariable Long id,
          @RequestParam(required = false) String status) { /* ... */ }

@PostMapping("/orders")
Order create(@RequestBody CreateOrderRequest request) { /* deserialized from the JSON body */ }
```

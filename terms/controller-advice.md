---
term: "@ControllerAdvice / @ExceptionHandler"
sort: controller advice
---
`@ExceptionHandler` maps a specific exception type to a method that builds the HTTP response for it; putting those methods in a class annotated `@ControllerAdvice` (or `@RestControllerAdvice`) applies them globally across every controller instead of repeating the same `try/catch` in each one. This is the standard way to turn scattered error-handling code into one consistent place that decides the status code and JSON body for every kind of failure.

```java
@RestControllerAdvice
class ApiExceptionHandler {

    @ExceptionHandler(OrderNotFoundException.class)
    ResponseEntity<ErrorResponse> handleNotFound(OrderNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ErrorResponse(ex.getMessage()));
    }
}
```

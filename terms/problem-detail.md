---
term: ProblemDetail (RFC 7807)
sort: problemdetail
---
`ProblemDetail` is Spring's built-in type for RFC 7807 "problem details" — a standardized JSON shape for API errors (`type`, `title`, `status`, `detail`, `instance`) instead of every team inventing its own ad hoc error format. Returning one from an [`@ExceptionHandler`](#controller-advice) gives API consumers a predictable, machine-parseable error contract across every endpoint, rather than a different shape per controller.

```java
@ExceptionHandler(OrderNotFoundException.class)
ProblemDetail handleNotFound(OrderNotFoundException ex) {
    ProblemDetail problem = ProblemDetail.forStatus(HttpStatus.NOT_FOUND);
    problem.setDetail(ex.getMessage());
    return problem; // serializes as a standardized application/problem+json body
}
```

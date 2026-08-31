---
term: Idempotency
---
An operation is idempotent if calling it once has the same effect as calling it many times — `PUT /orders/5 {status: "shipped"}` is idempotent (setting the same status repeatedly doesn't change the outcome), while `POST /orders` typically isn't (each call creates a new order). Idempotency matters most when [retries](#retryable) are involved: a client that times out waiting for a response has no way to know if the request actually succeeded, so it must retry, and only an idempotent operation (or one guarded by a client-supplied idempotency key the server deduplicates on) makes that retry safe rather than a duplicate charge or a duplicate order.

```java
@PostMapping("/payments")
Payment charge(@RequestHeader("Idempotency-Key") String key, @RequestBody ChargeRequest request) {
    return paymentRepository.findByIdempotencyKey(key)
            .orElseGet(() -> processCharge(key, request)); // a retried request with the same key is a no-op
}
```

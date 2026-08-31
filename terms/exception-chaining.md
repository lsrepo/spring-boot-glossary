---
term: Exception chaining (cause)
sort: exception chaining
---
Wrapping a low-level exception in a higher-level one loses the original stack trace and message unless the new exception is constructed with the old one as its `cause` — `new ServiceException("failed", originalException)` — which Java preserves and prints as a "Caused by:" chain. Catching an exception and rethrowing a different type without setting the cause is a common mistake that destroys the real root cause, leaving whoever reads the log with no way to trace the failure back to where it actually started.

```java
try {
    repository.save(order);
} catch (SQLException e) {
    throw new OrderPersistenceException("Could not save order", e); // preserves the original cause
}
```

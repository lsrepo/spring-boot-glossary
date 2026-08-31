---
term: "@Retryable (retry pattern)"
sort: retryable
---
`@Retryable` (from Spring Retry) re-invokes a method automatically if it throws a specified exception, up to a configured number of attempts, typically with a backoff delay between them — turning a manual `try`/`catch`/loop into one declarative annotation. It's meant for genuinely transient failures — a flaky network call, a momentarily unavailable downstream service — not for bugs or permanent failures, since blindly retrying something that will never succeed just wastes time and load.

```java
@Retryable(retryFor = TransientDataAccessException.class, maxAttempts = 3, backoff = @Backoff(delay = 500))
void syncInventory() {
    inventoryClient.sync(); // retried up to 3 times, 500ms apart, only on this transient exception type
}
```

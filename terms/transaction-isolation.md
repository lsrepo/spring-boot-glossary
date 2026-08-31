---
term: Transaction isolation levels
---
Isolation level controls how much one transaction can see of another transaction's uncommitted or concurrent changes, trading correctness against concurrency. `READ_COMMITTED` (most databases' default) prevents reading uncommitted data but still allows a value to change between two reads in the same transaction (a "non-repeatable read"); `REPEATABLE_READ` fixes that but still allows new rows to appear in a repeated range query (a "phantom read"); `SERIALIZABLE` prevents all of it by effectively running transactions as if one at a time, at the cost of far more locking and contention. Spring exposes this with `@Transactional(isolation = ...)`, though most applications never override the database's default.

```java
@Transactional(isolation = Isolation.SERIALIZABLE) // strongest guarantee, most contention
void transferFunds(Account from, Account to, BigDecimal amount) { /* ... */ }
```

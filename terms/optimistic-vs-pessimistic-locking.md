---
term: Optimistic vs. pessimistic locking
sort: optimistic vs pessimistic locking
---
Optimistic locking assumes conflicts are rare: it reads data without locking anything, then checks a `@Version` column at write time and throws if another transaction updated the row first, so the caller can retry. Pessimistic locking assumes conflicts are common: it takes a database-level lock at read time (`SELECT ... FOR UPDATE`), blocking every other transaction from touching that row until it's released. Optimistic locking scales better and is the usual default, since most rows aren't contended; pessimistic locking trades that throughput for a guarantee that no other transaction can slip in, which matters when conflicts are frequent and retries would be expensive — bank transfers on the same account, for instance.

```java
@Entity
class Account {
    @Id Long id;
    BigDecimal balance;

    @Version
    Long version; // update fails with OptimisticLockException if this changed since it was read
}
```

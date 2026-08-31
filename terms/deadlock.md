---
term: Deadlock
---
A deadlock happens when two or more threads each hold a lock the other needs and neither will let go — thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1, and both wait forever. The standard prevention is simple in principle and easy to violate in practice: always acquire multiple locks in the same global order everywhere in the codebase, so a cycle like that can never form.

```java
// Deadlock risk: two methods acquire the same two locks in opposite order
void transfer(Account from, Account to) {
    synchronized (from) {
        synchronized (to) { /* ... */ } // if another thread does transfer(to, from) simultaneously — deadlock
    }
}
```

---
term: synchronized / ReentrantLock
sort: synchronized reentrantlock
---
`synchronized` acquires an object's intrinsic lock for the duration of a block or method, guaranteeing only one thread executes it at a time and — combined with the [Java Memory Model](#java-memory-model) — that changes made inside become visible to the next thread that acquires the same lock. `ReentrantLock` does the same job explicitly rather than via language syntax, at the cost of a `finally` block to guarantee release, but adds what `synchronized` can't: a timed or interruptible `tryLock()`, and fairness options to avoid one thread perpetually winning the race for the lock.

```java
private final ReentrantLock lock = new ReentrantLock();

void update() {
    lock.lock();
    try {
        // critical section
    } finally {
        lock.unlock(); // must be explicit — unlike synchronized, nothing releases this automatically
    }
}
```

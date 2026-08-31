---
term: ConcurrentHashMap
sort: concurrenthashmap
---
`ConcurrentHashMap` allows safe concurrent reads and writes without external synchronization, by locking only small internal segments of the map rather than the whole structure the way a `synchronized`-wrapped `HashMap` would — so two threads updating different keys rarely block each other at all. Its iterators are fail-safe (see [fail-fast vs. fail-safe iterators](#fail-fast-iterator)) rather than throwing `ConcurrentModificationException`, and compound operations like `computeIfAbsent` are atomic, which is what makes it the standard choice for a shared cache or counter map instead of hand-rolled locking.

```java
Map<String, AtomicInteger> counts = new ConcurrentHashMap<>();
counts.computeIfAbsent(key, k -> new AtomicInteger()).incrementAndGet(); // atomic, thread-safe
```

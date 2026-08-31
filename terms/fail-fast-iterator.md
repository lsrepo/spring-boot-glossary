---
term: Fail-fast vs. fail-safe iterators
sort: fail fast iterators
---
Most `java.util` collections use fail-fast iterators: if the collection is structurally modified while iterating — adding or removing an element any way other than through the iterator's own `remove()` — the next call to `next()` throws `ConcurrentModificationException` rather than risking silent, undefined behavior. Concurrent collections like `CopyOnWriteArrayList` or `ConcurrentHashMap` are fail-safe instead: their iterators work off a snapshot (or tolerate concurrent structural changes), so they never throw for this reason, but that also means the iteration may not reflect every change made during it.

```java
List<String> list = new ArrayList<>(List.of("a", "b", "c"));
for (String s : list) {
    if (s.equals("b")) list.remove(s); // throws ConcurrentModificationException on the next next()
}
```

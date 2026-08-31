---
term: WeakReference / SoftReference
sort: weak soft reference
---
A normal ("strong") reference keeps its object alive for garbage collection purposes no matter what; a `WeakReference` doesn't — the object it points to can be collected as soon as no strong references remain, which is what backs `WeakHashMap` and lets caches key on objects without preventing them from ever being freed. A `SoftReference` is a middle ground: the JVM is allowed to clear it, but in practice only does so under memory pressure, right before it would otherwise throw `OutOfMemoryError` — making it a common building block for memory-sensitive caches that should shrink automatically rather than crash the application.

```java
WeakReference<byte[]> weak = new WeakReference<>(new byte[1_000_000]);
System.gc();
System.out.println(weak.get()); // likely null — nothing else held a strong reference to the array
```

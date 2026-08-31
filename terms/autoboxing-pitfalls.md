---
term: Autoboxing pitfalls (null unboxing)
sort: autoboxing pitfalls
---
Autoboxing converts silently between a primitive and its wrapper — `int` and `Integer`, `boolean` and `Boolean` — often without any visible cast in the code, which is convenient until a wrapper holding `null` gets unboxed: `Integer count = null; int x = count;` compiles fine and throws `NullPointerException` at runtime, on a line with no `.` or method call in sight to hint why. It's an especially easy trap in a `Map<String, Integer>` where a missing key returns `null` from `get()`, and using it directly in arithmetic unboxes that `null` immediately.

```java
Map<String, Integer> counts = new HashMap<>();
int total = counts.get("missing") + 1; // NPE — get() returned null, then got auto-unboxed
```

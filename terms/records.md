---
term: Records
---
A record is a compact way to declare an immutable data carrier: `record Point(int x, int y) {}` generates a canonical constructor, private final fields, accessor methods named after the fields (not `getX()`, just `x()`), and matching `equals()`/`hashCode()`/`toString()` implementations for free. They can't extend another class (they implicitly extend `Record`) and every field is final, which is the trade-off for all that generated boilerplate disappearing — records are for plain data, not for objects that need mutable state or inheritance.

```java
record Point(int x, int y) {}

Point p1 = new Point(1, 2);
Point p2 = new Point(1, 2);
System.out.println(p1.equals(p2)); // true — generated equals() compares fields
System.out.println(p1.x());        // 1 — accessor, not getX()
```

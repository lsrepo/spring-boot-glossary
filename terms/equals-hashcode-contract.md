---
term: equals() / hashCode() contract
sort: equals hashcode contract
---
Java's contract requires that two objects considered equal by `equals()` must return the same value from `hashCode()` — but not the reverse, so unequal objects are allowed to collide. Overriding only `equals()` and leaving the default identity-based `hashCode()` breaks that contract silently: the object compares as equal but a `HashMap` or `HashSet` still files it under the wrong bucket, so lookups quietly fail to find an entry that's clearly "equal" by your own definition.

```java
record Point(int x, int y) {} // records generate a matching equals()/hashCode() pair for you

class BrokenPoint {
    int x, y;
    @Override
    public boolean equals(Object o) { /* compares x and y */ return true; }
    // no hashCode() override — inherited identity hash breaks HashSet/HashMap lookups
}
```

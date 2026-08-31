---
term: Inner class vs. static nested class
sort: inner class vs static nested class
---
A non-static inner class holds an implicit reference to the enclosing instance that created it, so it can access the outer object's fields directly but can't exist without one — you construct it as `outer.new Inner()`. A `static` nested class holds no such reference and behaves like any independent top-level class that just happens to be scoped inside another one for organization. The implicit reference is the trap: an inner class instance kept alive elsewhere (in a listener, a cache) transitively keeps its entire outer instance alive too, a subtle memory leak that a static nested class doesn't have.

```java
class Outer {
    class Inner { }        // holds an implicit reference to its Outer instance
    static class Nested { } // fully independent — no reference to any Outer instance
}

Outer outer = new Outer();
Outer.Inner inner = outer.new Inner();     // needs an Outer instance to construct
Outer.Nested nested = new Outer.Nested();  // doesn't
```

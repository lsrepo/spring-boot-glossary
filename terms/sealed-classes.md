---
term: Sealed classes
---
A `sealed` class or interface names exactly which classes are allowed to extend or implement it via a `permits` clause, closing off inheritance to everyone else — the opposite of Java's usual open-by-default extensibility. The payoff shows up with pattern matching: since the compiler knows the complete, fixed set of subtypes, a `switch` over a sealed type can be checked for exhaustiveness at compile time, catching a missing case instead of failing silently at runtime.

```java
sealed interface Shape permits Circle, Square {}
record Circle(double radius) implements Shape {}
record Square(double side) implements Shape {}

double area(Shape shape) {
    return switch (shape) {
        case Circle c -> Math.PI * c.radius() * c.radius();
        case Square s -> s.side() * s.side();
        // no default needed — the compiler knows these are the only two cases
    };
}
```

---
term: Pattern matching for switch
---
Modern `switch` can match on a value's type and shape, not just equality — a `case Circle c` branch both tests `instanceof` and binds the matched value to `c` in one step, eliminating the classic cast-after-`instanceof` boilerplate. Combined with [records](#records) and [sealed classes](#sealed-classes), record patterns can even destructure the matched object's components directly in the case label.

```java
Object shape = new Circle(5.0);

String description = switch (shape) {
    case Circle(double r) when r > 10 -> "big circle";
    case Circle(double r) -> "circle with radius " + r; // destructures the record directly
    case Square(double side) -> "square with side " + side;
    default -> "unknown shape";
};
```

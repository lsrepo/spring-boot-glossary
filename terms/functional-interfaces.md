---
term: Functional interfaces
---
A functional interface declares exactly one abstract method, which is what makes it possible to implement with a lambda expression instead of an anonymous class — the lambda's body simply becomes that one method. `@FunctionalInterface` isn't required for this to work, but it makes the intent explicit and gives the compiler a way to flag it as an error if a second abstract method is ever added by accident. `Runnable`, `Comparator<T>`, and the `java.util.function` package (`Function`, `Supplier`, `Predicate`, `Consumer`) are the most common examples.

```java
@FunctionalInterface
interface Validator<T> {
    boolean isValid(T value);
}

Validator<String> notEmpty = s -> !s.isEmpty(); // lambda implements the single abstract method
```

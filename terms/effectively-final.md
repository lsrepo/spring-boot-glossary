---
term: Effectively final (lambda capture)
sort: effectively final
---
A lambda or anonymous class can only capture a local variable from its enclosing scope if that variable is "effectively final" — never reassigned after its initial value, even without the `final` keyword. This exists because the lambda may run later, possibly on another thread, after the enclosing method has already returned; Java copies the variable's value into the lambda rather than sharing the original stack variable, so allowing reassignment afterward would silently produce different behavior depending on timing.

```java
int total = 0;
total = total + 5; // reassigned — no longer effectively final

Runnable r = () -> System.out.println(total); // compile error: variable must be final or effectively final
```

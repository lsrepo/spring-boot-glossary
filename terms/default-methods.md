---
term: Default methods (interface diamond problem)
sort: default methods
---
A `default` method gives an interface a body, letting new methods be added to an interface without breaking every class that already implements it — the original motivation was adding `forEach` and stream methods to Java's collection interfaces after the fact. It reopens a version of the "diamond problem": if a class implements two interfaces that both define the same default method, the compiler refuses to guess and forces the class to override it explicitly, resolving the ambiguity by hand.

```java
interface Greeter { default String greet() { return "Hello"; } }
interface Waver { default String greet() { return "Hi"; } }

class Person implements Greeter, Waver {
    @Override
    public String greet() { return Greeter.super.greet(); } // must resolve the conflict explicitly
}
```

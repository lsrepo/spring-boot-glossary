---
term: Covariant return types
---
When overriding a method, Java allows the override to declare a narrower (more specific) return type than the method it overrides, as long as that type is a subtype of the original — the override is still considered a valid match for the parent's method signature. This lets a subclass's overridden method hand back its own more specific type without a cast, which is exactly how `Object.clone()` overrides can return the concrete class instead of a bare `Object`.

```java
class Animal { Animal reproduce() { return new Animal(); } }

class Dog extends Animal {
    @Override
    Dog reproduce() { return new Dog(); } // narrower return type — still a valid override
}
```

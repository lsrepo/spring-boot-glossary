---
term: Method overloading vs. overriding
sort: method overloading vs overriding
---
Overloading picks which method to call at compile time, based on the declared (static) type of the arguments; overriding picks which implementation actually runs at runtime, based on the object's real (dynamic) type, regardless of the variable's declared type. This split is why passing `null` to an overloaded method can call an unexpected overload — the compiler resolves overloading using only the static type it can see — while calling an overridden method through a parent-typed reference still correctly runs the subclass's version.

```java
class Animal { void speak() { System.out.println("..."); } }
class Dog extends Animal { @Override void speak() { System.out.println("Woof"); } }

Animal a = new Dog();
a.speak(); // "Woof" — overriding resolves by the object's real type, not the variable's declared type
```

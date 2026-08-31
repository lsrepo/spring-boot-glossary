---
term: Reflection
---
Reflection lets code inspect and manipulate classes, methods, and fields at runtime — calling a method by name, reading a private field, or instantiating a class known only as a `String` — instead of everything being resolved at compile time. It's what makes frameworks like Spring possible at all (scanning classes for [annotations](#annotation), instantiating [beans](#bean) generically), but it bypasses normal compile-time type checking, is noticeably slower than direct calls, and is exactly the kind of dynamic class discovery that doesn't work in a [GraalVM native image](#graalvm-native-image) without extra configuration telling the compiler what to keep.

```java
Class<?> clazz = Class.forName("com.example.GreetingService");
Object instance = clazz.getDeclaredConstructor().newInstance();
Method greet = clazz.getMethod("greet");
greet.invoke(instance); // calls instance.greet() without the compiler ever seeing that type
```

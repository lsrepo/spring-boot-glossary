---
term: Type erasure
---
Type erasure means the compiler checks generic types like `List<String>` at compile time, then discards that information — at runtime, a `List<String>` and a `List<Integer>` are both just a `List`, and the JVM can't tell them apart. It exists because generics were added in Java 5 without breaking every class file compiled before it, but the cost is real: you can't do `new T()`, can't use `instanceof List<String>`, and two overloaded methods that only differ by generic type parameter won't even compile.

```java
List<String> strings = new ArrayList<>();
List<Integer> ints = new ArrayList<>();
System.out.println(strings.getClass() == ints.getClass()); // true — both are just List at runtime
```

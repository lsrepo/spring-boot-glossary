---
term: Method references
---
A method reference is shorthand for a lambda that does nothing but call an existing method — `String::toUpperCase` instead of `s -> s.toUpperCase()`. There are four flavors: a static method (`Integer::parseInt`), an instance method on a particular object (`myList::add`), an instance method on an arbitrary object of a type supplied as the parameter (`String::toUpperCase`, where the first lambda argument becomes the receiver), and a constructor (`ArrayList::new`) — the compiler tells them apart from context, which is also why the same `::` syntax can look confusingly different across cases.

```java
list.stream()
    .map(String::toUpperCase)      // instance method on the stream element itself
    .forEach(System.out::println); // instance method on a specific object (System.out)
```

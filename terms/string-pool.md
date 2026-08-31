---
term: String pool / interning
sort: string pool
---
String literals are stored once in a special region of the heap called the string pool, so two literals with the same text — `"hello"` written twice anywhere in the program — refer to the exact same object, letting `==` appear to work for literal comparison. A string built at runtime with `new String("hello")` or concatenation is a separate heap object even if the contents match, which is exactly why comparing strings with `==` instead of `.equals()` is a classic, hard-to-spot bug: it works by coincidence for literals and silently fails for anything constructed dynamically.

```java
String a = "hello";
String b = "hello";
String c = new String("hello");

System.out.println(a == b); // true — both point at the same pooled literal
System.out.println(a == c); // false — c is a distinct heap object
System.out.println(a.equals(c)); // true — always use equals() for content comparison
```

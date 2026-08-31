---
term: Integer caching (-128 to 127)
sort: integer caching
---
Autoboxing a small `int` into an `Integer` via `Integer.valueOf()` (which is what happens implicitly, not `new Integer()`) returns a cached, shared instance for values from -128 to 127, but a freshly allocated object outside that range — so `==` comparison on boxed integers appears to work by coincidence for small numbers and silently breaks for larger ones. It's a favorite trick question precisely because the code looks identical either way; the fix is the same as with strings: always compare boxed numeric types with `.equals()`, never `==`.

```java
Integer a = 100, b = 100;
Integer x = 200, y = 200;

System.out.println(a == b); // true — both hit the cached -128..127 pool
System.out.println(x == y); // false — outside the cache, two distinct objects
```

---
term: Varargs
---
A parameter declared as `String...` accepts zero, one, or many arguments and is really just syntactic sugar over an array — inside the method body it behaves exactly like `String[]`. Only one varargs parameter is allowed per method and it must come last, and mixing varargs with generics is a well-known trap: `List<String>... lists` compiles with an "unchecked" warning because arrays of generic types aren't reified, so the JVM can't actually enforce the element type at runtime.

```java
static int sum(int... numbers) { // equivalent to int[] numbers inside the method
    int total = 0;
    for (int n : numbers) total += n;
    return total;
}

sum();           // 0 arguments — valid
sum(1, 2, 3);    // varargs, called like normal arguments
sum(new int[]{1, 2, 3}); // an array works too — same thing under the hood
```

---
term: Bounded wildcards (PECS)
sort: bounded wildcards
---
`? extends T` accepts a `T` or any subtype and lets you safely *read* `T` values out, but not add to it, since the compiler can't know the exact subtype at the call site; `? super T` accepts `T` or any supertype and lets you safely *write* `T` values in, but only read them back as `Object`. The mnemonic is PECS — **P**roducer **E**xtends, **C**onsumer **S**uper — a collection you only pull items out of should use `extends`, one you only push items into should use `super`.

```java
static void copy(List<? extends Number> source, List<? super Number> dest) {
    for (Number n : source) { // reading from a producer — extends
        dest.add(n);          // writing to a consumer — super
    }
}
```

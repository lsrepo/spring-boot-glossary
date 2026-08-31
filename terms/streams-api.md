---
term: Streams API (intermediate vs. terminal operations)
sort: streams api
---
A stream pipeline is lazy: intermediate operations like `filter` and `map` just build up a description of the work and don't touch a single element until a terminal operation — `collect`, `forEach`, `count` — is called, which is what actually triggers the whole pipeline to run, one element at a time, front to back. This laziness is why calling `.filter(...)` alone does nothing observable, and why a stream can only be consumed once — trying to reuse it after a terminal operation throws `IllegalStateException`.

```java
Stream<String> names = list.stream().filter(s -> s.startsWith("A")); // nothing has run yet

long count = names.count(); // NOW the filter actually executes, once, element by element
```

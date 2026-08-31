---
term: Garbage collection (generational GC)
sort: garbage collection
---
The JVM reclaims memory for objects no longer reachable from any live reference, and most collectors (G1, the default since Java 9) do this generationally: new objects are allocated in a small "young" region and collected frequently and cheaply, while objects that survive several collections get promoted to an "old" region that's collected less often but more expensively. This split exists because most objects die young (a request-scoped object, a loop variable), so optimizing for that common case keeps the far more expensive full-heap collections rare.

```bash
# Switch collectors or print GC activity to see this behavior directly
java -XX:+UseG1GC -Xlog:gc app.jar
```

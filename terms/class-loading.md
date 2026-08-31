---
term: Class loading (ClassLoader delegation)
sort: class loading
---
Before the JVM can use a class it has to be loaded, linked, and initialized, and by default every `ClassLoader` delegates upward first — asking its parent to load a class before trying itself — so the bootstrap loader (core JDK classes) and the application loader don't accidentally clash over the same class name. This is why a jar that bundles its own copy of a library the JVM already loaded elsewhere on the classpath can trigger baffling `ClassCastException`s: the "same" class loaded by two different loaders is treated as two distinct, incompatible types.

```java
System.out.println(String.class.getClassLoader());        // null — loaded by the bootstrap loader
System.out.println(MyApp.class.getClassLoader());         // the application classloader
```

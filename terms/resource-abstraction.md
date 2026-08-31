---
term: Resource abstraction
---
Spring's `Resource` interface wraps "a thing that can be read as a stream" behind one API, regardless of whether the underlying location is a file on disk, a [classpath](#classpath) entry, a URL, or a byte array — so code that needs to read a template or a config file doesn't need separate branches for "is this running from a jar or from the filesystem?" A prefix like `classpath:`, `file:`, or `https:` in a location string tells Spring which `Resource` implementation to resolve it with.

```java
@Value("classpath:templates/email.html")
Resource template; // resolved whether the app is running from an IDE, a jar, or a native image

String content = new String(template.getInputStream().readAllBytes());
```

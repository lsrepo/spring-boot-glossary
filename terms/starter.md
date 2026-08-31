---
term: Starter
---
A starter is a curated Maven or Gradle dependency descriptor — like `spring-boot-starter-web` or `spring-boot-starter-data-jpa` — that pulls in a compatible set of libraries for a particular purpose in one line, instead of hand-picking and version-matching each one. Adding a starter to the [classpath](#classpath) is also what typically triggers the matching [auto-configuration](#auto-configuration).

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
```

---
term: Developer tools (DevTools)
sort: developer tools
---
`spring-boot-devtools` is an optional dependency that speeds up the local development loop: it triggers an automatic application restart whenever a [classpath](#classpath) file changes, disables template and resource caching, and enables LiveReload in the browser. It's excluded from the production artifact by default, since Spring Boot marks it `optional` and never lets it leak into a deployed jar.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <optional>true</optional>
</dependency>
```

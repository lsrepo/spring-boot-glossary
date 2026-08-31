---
term: Scope
---
A bean's scope determines how many instances the [container](#application-context) creates and how long each one lives. `singleton` — one shared instance per container, the default — and `prototype` — a new instance every time the bean is requested — are the two most common; web applications also add `request` and `session` scopes tied to the HTTP lifecycle.

```java
@Bean
@Scope("prototype")
ReportBuilder reportBuilder() {
    return new ReportBuilder();
}
```

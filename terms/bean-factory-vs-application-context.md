---
term: BeanFactory vs. ApplicationContext
sort: beanfactory vs applicationcontext
---
`BeanFactory` is the root interface for Spring's IoC [container](#application-context): it can create beans and wire dependencies, but does so lazily and offers little beyond that. `ApplicationContext` extends it with the features every real application actually needs — eager singleton instantiation at startup (so misconfiguration fails fast instead of on first use), event publishing, internationalization, and integration with Spring's `Environment` abstraction — which is why `ApplicationContext` is effectively always what "the container" means in practice, and `BeanFactory` is rarely used directly.

```java
ApplicationContext context = SpringApplication.run(DemoApplication.class, args);
// almost never written directly:
BeanFactory factory = context; // ApplicationContext extends (and is-a) BeanFactory
```

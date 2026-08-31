---
term: Bean lifecycle (@PostConstruct / @PreDestroy)
sort: bean lifecycle
---
A bean's lifecycle runs from construction and dependency injection, through an optional initialization callback once every property is set, to a destruction callback as the [container](#application-context) shuts down. `@PostConstruct` and `@PreDestroy` are the usual way to hook into it — plain JDK annotations rather than Spring-specific ones, so the class stays testable without a container — though the older `InitializingBean`/`DisposableBean` interfaces and a `@Bean(initMethod=..., destroyMethod=...)` attribute do the same thing.

```java
@Component
public class ConnectionPool {

    @PostConstruct
    void open() { /* runs once dependencies are injected */ }

    @PreDestroy
    void close() { /* runs as the container shuts down */ }
}
```

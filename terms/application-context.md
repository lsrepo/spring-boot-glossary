---
term: Container (ApplicationContext)
sort: container
---
The container is the runtime that creates, configures, and manages the lifecycle of [beans](#bean) — in Spring this is the `ApplicationContext`. It resolves dependencies between beans, applies [scopes](#scope), and publishes application events, acting as the concrete implementation of [inversion of control](#inversion-of-control).

```java
ApplicationContext context = SpringApplication.run(DemoApplication.class, args);
GreetingService service = context.getBean(GreetingService.class);
```

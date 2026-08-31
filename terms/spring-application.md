---
term: SpringApplication
sort: springapplication
---
`SpringApplication` is the class whose static `run()` method actually bootstraps a Spring Boot application: it creates the [container](#application-context), registers configuration sources, starts an [embedded server](#embedded-server) if one is needed, and fires application events as startup proceeds. Calling it is normally the entire body of `main()`, generated for you by Spring Initializr on every new project.

```java
SpringApplication app = new SpringApplication(DemoApplication.class);
app.setBannerMode(Banner.Mode.OFF);
app.run(args);
```

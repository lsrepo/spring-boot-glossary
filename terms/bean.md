---
term: Bean
---
A bean is an object whose lifecycle — instantiation, configuration, and wiring — is managed by the Spring [container](#application-context) rather than by your own code. Beans are declared implicitly, by annotating a class with a stereotype like `@Component`, or explicitly, by annotating a factory method with `@Bean` inside a `@Configuration` class.

```java
@Configuration
class AppConfig {

    @Bean
    GreetingService greetingService() {
        return new GreetingService();
    }
}
```

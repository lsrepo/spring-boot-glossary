---
term: "@SpringBootApplication"
sort: spring boot application
---
`@SpringBootApplication` is a convenience meta-annotation combining three others: `@SpringBootConfiguration` (marks the class as a [bean](#bean) source), `@EnableAutoConfiguration` (turns on [auto-configuration](#auto-configuration)), and `@ComponentScan` (turns on [component scanning](#component-scanning) rooted at the annotated class's package). It's the single annotation placed on a Spring Boot application's main class.

```java
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

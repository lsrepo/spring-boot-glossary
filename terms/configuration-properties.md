---
term: "@ConfigurationProperties"
sort: configuration properties
---
`@ConfigurationProperties` binds a group of [externalized configuration](#externalized-configuration) values onto a plain Java object, giving type-safe, structured configuration instead of scattered `@Value` lookups. The target class is typically registered as a [bean](#bean) via `@EnableConfigurationProperties` or [component scanning](#component-scanning).

```java
@ConfigurationProperties(prefix = "app.mail")
public class MailProperties {
    private String host;
    private int port = 587;
    // getters and setters
}
```

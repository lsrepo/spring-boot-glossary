---
term: Environment abstraction
---
`Environment` is Spring's unified read interface over every property source at once — command-line arguments, [`@ConfigurationProperties`](#configuration-properties) sources, `application.yml`, environment variables — plus the currently active [profiles](#profile). Rather than each part of the framework knowing about `.yml` files, JVM system properties, or the OS environment individually, everything goes through `Environment.getProperty(...)`, which is also what `@Value` and `@ConfigurationProperties` binding use internally.

```java
@Autowired
Environment env;

String url = env.getProperty("app.datasource.url"); // resolves through every configured source, in order
boolean isDev = env.acceptsProfiles(Profiles.of("dev"));
```

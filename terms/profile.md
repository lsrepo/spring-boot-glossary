---
term: Profile
---
A profile is a named label — `dev`, `test`, `prod`, and so on — used to conditionally activate [beans](#bean) or property values for a particular environment. A bean annotated `@Profile("dev")` is only registered when that profile is active, and `application-{profile}.yml` files let you override [externalized configuration](#externalized-configuration) per environment.

```java
@Bean
@Profile("dev")
DataSource devDataSource() {
    return new EmbeddedDatabaseBuilder().setType(H2).build();
}
```

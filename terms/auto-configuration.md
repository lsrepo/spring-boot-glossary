---
term: Auto-configuration
---
Auto-configuration is Spring Boot's mechanism for automatically registering [beans](#bean) based on what's on the [classpath](#classpath), what beans already exist, and property values — for example, adding an embedded Tomcat bean the moment `spring-boot-starter-web` is present. Each auto-configuration class is conditional, guarded by annotations like `@ConditionalOnClass` and `@ConditionalOnMissingBean`, so any bean you define explicitly always takes precedence.

```java
@Configuration
@ConditionalOnClass(DataSource.class)
@ConditionalOnMissingBean(DataSource.class)
class DataSourceAutoConfiguration {

    @Bean
    DataSource dataSource() {
        return new HikariDataSource();
    }
}
```

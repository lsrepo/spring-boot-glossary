---
term: "@Conditional"
sort: conditional
---
`@Conditional` registers a bean only if a supplied condition evaluates to true at startup, and Spring Boot builds a family of specific conditions on top of it — `@ConditionalOnClass` (is this on the [classpath](#classpath)?), `@ConditionalOnMissingBean` (has the user already defined one?), `@ConditionalOnProperty` (is this setting turned on?) — which is exactly the mechanism [auto-configuration](#auto-configuration) is built from. You can use the same annotations in your own `@Configuration` classes to make a bean's registration depend on what else is present.

```java
@Bean
@ConditionalOnProperty(name = "app.feature.beta", havingValue = "true")
BetaFeatureService betaFeatureService() {
    return new BetaFeatureService();
}
```

---
term: Spring Expression Language (SpEL)
sort: spring expression language
---
SpEL is a small expression language, written as a string inside `#{...}`, that Spring evaluates at runtime rather than compile time — it can reference bean properties, call methods, and use operators, which is what powers `@Value("#{systemProperties['user.home']}")`, `@PreAuthorize("hasRole('ADMIN')")`, and `@Cacheable(key = "#userId")`. Because it's a full string evaluated dynamically, an unvalidated expression built from user input is a real injection risk, similar in spirit to building raw SQL from user input.

```java
@Value("#{2 * 10}") // evaluated at bean creation: 20
private int computed;

@PreAuthorize("#userId == authentication.principal.id") // references method arguments and context
void updateProfile(Long userId) { /* ... */ }
```

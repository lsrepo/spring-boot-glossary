---
term: SecurityFilterChain / @PreAuthorize
sort: security filter chain
---
A `SecurityFilterChain` is the ordered list of servlet filters — authentication, CSRF checks, authorization — that every incoming request passes through before it reaches a controller; Spring Boot auto-configures one the moment `spring-boot-starter-security` is on the [classpath](#classpath). `@PreAuthorize` complements it at the method level, evaluating a Spring Expression Language condition against the current user's authorities before the method runs, so authorization rules can sit next to the business logic they protect instead of living only in the URL-level filter chain.

```java
@Bean
SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http.authorizeHttpRequests(auth -> auth
            .requestMatchers("/public/**").permitAll()
            .anyRequest().authenticated())
        .build();
}

@PreAuthorize("hasRole('ADMIN')")
void deleteOrder(Long id) { /* ... */ }
```

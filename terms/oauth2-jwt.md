---
term: OAuth2 / JWT
sort: oauth2 jwt
---
OAuth2 is a protocol for one application to get limited, delegated access to a resource on a user's behalf without ever seeing their password — it defines roles (resource owner, client, authorization server, resource server) and flows for issuing an access token. A JWT (JSON Web Token) is one common *format* for that token: a signed, Base64-encoded blob containing claims (user ID, roles, expiry) that a resource server can verify and trust without calling back to the authorization server for every request — the two are often used together but are independent concepts, and OAuth2 doesn't require JWTs at all.

```java
@Bean
SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http.oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
        .build(); // validates the JWT's signature and claims on every incoming request
}
```

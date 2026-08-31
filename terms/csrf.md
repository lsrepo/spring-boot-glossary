---
term: CSRF protection
---
Cross-Site Request Forgery tricks a logged-in user's browser into submitting a request to your site from a different, malicious page — the browser attaches the user's real session cookie automatically, so the request looks legitimate to the server. Spring Security's default CSRF protection requires a per-session, unpredictable token to accompany any state-changing request; a malicious page can't know that token, so its forged request is rejected. It's specifically a cookie-based-session problem — a stateless API authenticated with a bearer token in a header (rather than a cookie) isn't vulnerable the same way, which is why Spring Security disables CSRF protection by default for such APIs.

```java
@Bean
SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http.csrf(csrf -> csrf.disable()) // reasonable only for stateless, token-authenticated APIs
        .build();
}
```

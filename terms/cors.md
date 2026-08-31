---
term: CORS (@CrossOrigin)
sort: cors
---
Cross-Origin Resource Sharing is the browser's own security mechanism — not a Spring feature — that blocks a page on one origin (`app.example.com`) from reading responses from another (`api.example.com`) unless the server explicitly opts in with `Access-Control-Allow-Origin` and related headers. `@CrossOrigin` (or a global `CorsConfigurationSource` bean) tells Spring MVC to add those headers for the specified origins; it's purely a server-side allowlist, and it does nothing to protect the server itself — it exists to protect *users* from a malicious page silently making authenticated requests on their behalf.

```java
@CrossOrigin(origins = "https://app.example.com")
@GetMapping("/orders")
List<Order> list() { /* browsers from other origins are blocked from reading this response */ }
```

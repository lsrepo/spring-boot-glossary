---
term: MDC / correlation ID
sort: mdc correlation id
---
The Mapped Diagnostic Context is a thread-local map that a logging framework automatically includes in every log line written from that thread, without changing every individual log statement — putting a request's correlation ID into MDC once, at the start of request handling, means every subsequent log line from anywhere in that request's call stack carries it, making it possible to grep one request's complete story out of an otherwise interleaved, concurrent log stream. Like other [`ThreadLocal`-based context](#thread-local-context), it doesn't survive a hop to a different thread unless it's explicitly propagated.

```java
class CorrelationIdFilter implements Filter {
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) {
        MDC.put("correlationId", UUID.randomUUID().toString());
        try {
            chain.doFilter(req, res); // every log line downstream now includes this correlationId
        } finally {
            MDC.clear();
        }
    }
}
```

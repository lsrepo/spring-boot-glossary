---
term: HandlerInterceptor vs. Filter
sort: handlerinterceptor vs filter
---
A servlet `Filter` runs before the request even reaches Spring MVC — it operates at the container level and has no idea which controller method will eventually handle the request. A `HandlerInterceptor` runs inside Spring MVC's own request-handling pipeline, after the [`DispatcherServlet`](#dispatcher-servlet) has already resolved which controller method will handle the request, so it can inspect that handler and hook in before, after, or once rendering completes. Use a `Filter` for cross-cutting, framework-agnostic concerns (CORS, gzip); use a `HandlerInterceptor` when the logic needs to know about the specific controller or `@RequestMapping` being invoked.

```java
class AuditInterceptor implements HandlerInterceptor {
    public boolean preHandle(HttpServletRequest req, HttpServletResponse res, Object handler) {
        System.out.println("About to invoke: " + handler); // knows the exact controller method
        return true;
    }
}
```

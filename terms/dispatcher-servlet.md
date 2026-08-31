---
term: DispatcherServlet
sort: dispatcherservlet
---
`DispatcherServlet` is the front controller at the center of Spring MVC: every incoming HTTP request passes through it first, and it delegates to the matching `@Controller` method based on request mappings, then renders the result. Spring Boot auto-configures and registers one automatically against `/` the moment `spring-boot-starter-web` is on the [classpath](#classpath) — you rarely need to touch it directly.

```java
@RestController
public class GreetingController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!"; // handled by the auto-configured DispatcherServlet
    }
}
```

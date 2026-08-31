---
term: Annotation
---
An annotation is metadata attached to a class, method, or field using `@Name` syntax, read by tools or frameworks at compile time or runtime instead of affecting program logic directly. Spring relies on annotations rather than XML to configure applications — stereotypes like `@Component` mark classes for [component scanning](#component-scanning), while `@Bean` and `@Autowired` declare and wire dependencies.

```java
@Component
public class GreetingService {

    public String greet() {
        return "Hello!";
    }
}
```

---
term: Component scanning
---
Component scanning is the process by which Spring searches a set of packages for classes annotated with stereotypes like `@Component`, `@Service`, `@Repository`, or `@Controller`, and registers each one as a [bean](#bean) automatically. `@SpringBootApplication` enables scanning of the annotated class's own package and all its sub-packages by default, which is why Spring Boot projects conventionally put their main class in the root package.

```java
@SpringBootApplication // includes @ComponentScan
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

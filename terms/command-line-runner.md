---
term: CommandLineRunner / ApplicationRunner
sort: command line runner
---
`CommandLineRunner` and `ApplicationRunner` are functional interfaces for running code once, right after the [container](#application-context) has started and all [beans](#bean) exist — a common place to seed data or kick off a startup task. `ApplicationRunner` receives a parsed `ApplicationArguments` object instead of the raw `String[]`, and when multiple runners exist, `@Order` controls the sequence they run in.

```java
@Component
public class DataSeeder implements CommandLineRunner {

    @Override
    public void run(String... args) {
        System.out.println("Application started with args: " + Arrays.toString(args));
    }
}
```

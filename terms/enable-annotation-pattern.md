---
term: "@Enable* annotations"
sort: enable annotations
---
Annotations like `@EnableScheduling`, `@EnableCaching`, and `@EnableAsync` follow a consistent pattern: each one is meta-annotated with `@Import`, pulling in a `@Configuration` class that registers the [beans](#bean) needed to make that feature work — turning `@Scheduled` or `@Async` from inert markers into annotations Spring actually acts on. Recognizing the pattern demystifies a lot of Spring's "magic": these aren't special language features, just ordinary configuration classes imported by a conveniently-named annotation.

```java
@SpringBootApplication
@EnableScheduling // imports the infrastructure that makes @Scheduled methods actually run
public class DemoApplication { }
```

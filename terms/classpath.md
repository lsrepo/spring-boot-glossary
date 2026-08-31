---
term: Classpath
---
The classpath is the list of directories and JAR files the JVM searches when loading classes at runtime. Spring Boot's [auto-configuration](#auto-configuration) inspects the classpath to decide what to configure automatically — if `spring-webmvc` is present, it configures a web application; if it's absent, that configuration is skipped entirely.

```bash
java -cp "app.jar:lib/*" com.example.DemoApplication
```

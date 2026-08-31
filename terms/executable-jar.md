---
term: Executable JAR (fat JAR)
sort: executable jar
---
An executable — or "fat" — JAR bundles an application's compiled classes together with every one of its dependencies' classes into a single archive, plus a manifest that makes it directly runnable. Spring Boot builds this with its Maven or Gradle plugin, nesting dependency JARs inside `BOOT-INF/lib` and using a custom class loader to load them, so the whole app ships and runs as one file.

```bash
./mvnw clean package
java -jar target/demo-0.0.1-SNAPSHOT.jar
```

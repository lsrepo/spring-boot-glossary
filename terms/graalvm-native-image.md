---
term: GraalVM native image
sort: graalvm native image
---
A GraalVM native image is a standalone executable produced by ahead-of-time (AOT) compiling a Java application, rather than running its bytecode on a JVM — it starts in milliseconds and uses a fraction of the memory, at the cost of a much longer build step. Spring Boot supports this through its build plugin and Spring's own AOT processing, which precomputes [bean](#bean) definitions and [auto-configuration](#auto-configuration) decisions at build time, since reflection-based scanning isn't available at runtime in a native image.

```bash
./mvnw -Pnative native:compile
./target/demo
```

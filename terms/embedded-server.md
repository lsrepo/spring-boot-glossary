---
term: Embedded server
---
An embedded server is an HTTP server — Tomcat, Jetty, or Undertow — bundled inside the application's own process rather than installed separately on the host. `SpringApplication` starts it programmatically at boot, which is what lets a Spring Boot app run as a single [executable JAR](#executable-jar) with `java -jar app.jar` and nothing else to install.

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <!-- pulls in an embedded Tomcat by default -->
</dependency>
```

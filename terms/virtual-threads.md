---
term: Virtual threads
---
Virtual threads, introduced by Project Loom in Java 21, are lightweight threads managed by the JVM rather than mapped one-to-one onto OS threads — millions can exist at once, and a blocking call parks the virtual thread instead of tying up a scarce OS thread. Spring Boot 3.2+ can run each request on its own virtual thread by setting a single property, letting ordinary blocking code — like a JDBC call — scale like non-blocking code without being rewritten reactively.

```yaml
spring:
  threads:
    virtual:
      enabled: true
```

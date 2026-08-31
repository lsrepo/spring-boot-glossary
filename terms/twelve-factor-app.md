---
term: Twelve-factor app
sort: twelve factor app
---
The twelve-factor methodology is a set of principles for building applications that run reliably as disposable, horizontally-scaled processes in the cloud — config lives in environment variables rather than code, the same build is deployed unchanged across every environment, and the process treats logs as an event stream rather than managing log files itself. Spring Boot lines up with much of it out of the box: [externalized configuration](#externalized-configuration) satisfies the config factor, an [executable jar](#executable-jar) with no external runtime dependency satisfies the "build, release, run" separation, and stateless request handling satisfies disposability.

```yaml
# Config from the environment, not hardcoded — factor III
spring:
  datasource:
    url: ${DATABASE_URL}
    password: ${DATABASE_PASSWORD}
```

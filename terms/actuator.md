---
term: Actuator
---
Spring Boot Actuator is a [starter](#starter) that exposes production-ready endpoints for monitoring and managing a running application — health, metrics, environment, and more — over HTTP or JMX. Auto-configuration registers each endpoint as a [bean](#bean) once the dependency is present, and each one can be individually enabled, disabled, or secured through configuration.

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health, info, metrics
```

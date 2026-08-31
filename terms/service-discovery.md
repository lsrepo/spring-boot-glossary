---
term: Service discovery (Eureka)
---
In a [microservices](#monolith-vs-microservices) deployment where instances scale up and down and get rescheduled to new IPs constantly, hardcoding hostnames doesn't work — service discovery solves it by having each instance register itself with a shared registry (Eureka is Spring Cloud's default) on startup, and having callers ask the registry for a current, healthy instance list instead of a fixed address. It pairs naturally with client-side load balancing, spreading calls across whichever instances the registry currently reports as available.

```yaml
eureka:
  client:
    service-url:
      defaultZone: http://eureka-server:8761/eureka
```

---
term: API gateway pattern
---
An API gateway sits in front of every [microservice](#monolith-vs-microservices) as the single entry point clients talk to, handling cross-cutting concerns once — routing, authentication, rate limiting, request logging — instead of every downstream service reimplementing them individually. Spring Cloud Gateway is the standard Spring implementation, itself built on the reactive stack so it can handle high connection volume without a thread-per-request cost. The trade-off is a new single point of failure and an extra network hop on every request, which is why it's worth adopting only once there's more than one service for it to actually front.

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: orders-service
          uri: lb://orders-service # load-balanced, resolved via service discovery
          predicates: [Path=/orders/**]
```

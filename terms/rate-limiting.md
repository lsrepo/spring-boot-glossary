---
term: Rate limiting
---
Rate limiting caps how many requests a client can make in a given time window, protecting a service from being overwhelmed by a runaway client, a bug in a retry loop, or deliberate abuse — the common algorithms are the token bucket (allows controlled bursts up to a capacity) and the sliding window (a smoother, stricter average rate over time). It's typically enforced at the [API gateway](#api-gateway) so every downstream service benefits without implementing it individually, and a limited client gets back a `429 Too Many Requests` rather than being served slowly or dropped silently.

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: orders-service
          uri: lb://orders-service
          filters:
            - name: RequestRateLimiter
              args: { redis-rate-limiter.replenishRate: 10, redis-rate-limiter.burstCapacity: 20 }
```

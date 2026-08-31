---
term: Application availability (liveness / readiness)
sort: application availability
---
Application availability tracks two states an orchestrator like Kubernetes cares about: **liveness** — is the application in a state where it should be restarted if broken — and **readiness** — is it currently able to accept traffic. Spring Boot updates both automatically as the [container](#application-context) starts and stops, and the [Actuator](#actuator) exposes them as separate health groups so a probe can check each independently.

```yaml
management:
  endpoint:
    health:
      probes:
        enabled: true
```

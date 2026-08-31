---
term: Health indicator
sort: health indicator
---
A `HealthIndicator` is a bean that reports the up/down status of one dependency or subsystem — a database, message broker, or disk — which the [Actuator](#actuator)'s `/health` endpoint then aggregates into one overall status. Spring Boot auto-configures indicators for common dependencies already on the [classpath](#classpath), such as a `DataSource` or Redis connection, and you can add your own by implementing the interface.

```java
@Component
public class OrderQueueHealthIndicator implements HealthIndicator {

    @Override
    public Health health() {
        return isQueueReachable()
                ? Health.up().build()
                : Health.down().withDetail("reason", "queue unreachable").build();
    }
}
```

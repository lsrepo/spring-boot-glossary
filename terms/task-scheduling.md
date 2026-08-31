---
term: Task execution and scheduling (@Async / @Scheduled)
sort: task execution and scheduling
---
`@Async` runs a method on a separate thread from a task executor instead of the caller's thread, while `@Scheduled` runs a method repeatedly on a fixed delay, fixed rate, or cron expression — both need `@EnableAsync`/`@EnableScheduling`, which Spring Boot's auto-configuration provides once a suitable executor bean exists. Spring Boot auto-configures a sensible default `TaskExecutor` and `TaskScheduler`, which as of Spring Boot 3.2+ can run tasks on [virtual threads](#virtual-threads) instead of platform threads.

```java
@Scheduled(fixedRate = 60_000)
public void syncInventory() {
    // runs every 60 seconds on the auto-configured TaskScheduler
}
```

---
term: Testcontainers
---
Testcontainers spins up real, disposable Docker containers — an actual PostgreSQL, Kafka, or Redis instance — for the duration of a test run, instead of mocking the database or relying on a lightweight in-memory substitute like H2 that doesn't behave identically to production. Spring Boot's `@ServiceConnection` support wires the container's connection details into the application context automatically, so an integration test runs against the same database engine production uses, catching SQL-dialect bugs that an H2-based test would miss entirely.

```java
@SpringBootTest
@Testcontainers
class OrderRepositoryTest {
    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16");

    // tests run against a real, throwaway Postgres instance, not an H2 stand-in
}
```

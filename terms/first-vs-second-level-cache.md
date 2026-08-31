---
term: First-level vs. second-level cache
sort: first vs second level cache
---
The first-level cache is the [persistence context](#persistence-context) itself — scoped to one `EntityManager`, so it disappears at the end of each transaction and is always on with no configuration. A second-level cache sits above that, shared across transactions and sessions (backed by Ehcache, Redis, or similar), and must be explicitly enabled and configured per entity — it can dramatically cut database load for read-heavy, rarely-changed data, but introduces a real risk of serving stale data if something else updates the row directly in the database, bypassing Hibernate entirely.

```java
@Entity
@Cacheable // opts this entity into the second-level cache, if one is configured
class ProductCategory { /* rarely changes — a good second-level cache candidate */ }
```

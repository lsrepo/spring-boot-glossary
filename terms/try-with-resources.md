---
term: try-with-resources / AutoCloseable
sort: try with resources
---
A resource declared in the parentheses of a `try` — anything implementing `AutoCloseable` — gets its `close()` method called automatically when the block exits, whether normally or via an exception, in the reverse order the resources were declared. This replaces the classic, easy-to-get-wrong pattern of a `finally` block that has to null-check the resource and can itself throw, masking the original exception; try-with-resources instead attaches a masked exception as a "suppressed" exception on the original one instead of losing it.

```java
try (Connection conn = dataSource.getConnection();
     PreparedStatement stmt = conn.prepareStatement(sql)) {
    stmt.executeUpdate();
} // conn and stmt are both closed automatically, in reverse order, even if executeUpdate() throws
```

---
term: Optional
---
`Optional<T>` wraps a value that might be absent, forcing callers to explicitly handle the empty case instead of silently risking a `NullPointerException`. It's easy to misuse, though: wrapping a field in `Optional` (rather than just a method's return type), calling `.get()` without checking `.isPresent()` first, or using it as a method parameter all defeat its purpose and are widely considered anti-patterns — its intended use is narrowly as a return type communicating "this might not have a value."

```java
Optional<User> findByEmail(String email) { /* ... */ }

// Idiomatic: chain through it, never call .get() blindly
String name = findByEmail(email)
        .map(User::getName)
        .orElse("Guest");
```

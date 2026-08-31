---
term: Password encoding (BCrypt)
sort: password encoding
---
Passwords are never stored as plain text or even a plain hash — `PasswordEncoder` implementations like `BCryptPasswordEncoder` apply a deliberately slow, salted hashing algorithm, so that even a stolen database of hashes resists brute-force and rainbow-table attacks far better than a fast hash like plain SHA-256 would. Each call to `encode()` produces a different output for the same password (the salt is embedded in the result), which is why comparing passwords means calling `matches()` rather than re-hashing and comparing strings with `==` or `.equals()`.

```java
PasswordEncoder encoder = new BCryptPasswordEncoder();
String hash = encoder.encode("mypassword"); // different output every time — salt is embedded
boolean valid = encoder.matches("mypassword", hash); // true — never compare hashes directly
```

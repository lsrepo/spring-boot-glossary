---
term: Externalized configuration
---
Externalized configuration lets the same packaged application behave differently across environments by pulling values from outside the code — `application.yml`, environment variables, command-line arguments, or a config server — instead of hardcoding them. Spring Boot merges these sources using a fixed precedence order (command-line arguments override environment variables, which override `application.yml`), so operators can change behavior without a rebuild.

```yaml
# application.yml
server:
  port: ${PORT:8080}
```

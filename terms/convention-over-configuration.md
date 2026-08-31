---
term: Convention over configuration (opinionated framework)
sort: convention over configuration
---
Convention over configuration means a framework assumes sensible defaults and only asks you to configure the exceptions — Spring Boot decides how a typical application should be wired and gets out of the way once your needs diverge from that shape. This is the philosophy behind [auto-configuration](#auto-configuration) and [starters](#starter): being "opinionated" trades some fine-grained control for a drastic cut in boilerplate and decision fatigue, and every default stays overridable when a project doesn't fit the convention.

```gradle
// No XML, no explicit DataSource bean, no server config —
// adding this one starter is the "convention"; Spring Boot infers the rest.
implementation("org.springframework.boot:spring-boot-starter-data-jpa")
```

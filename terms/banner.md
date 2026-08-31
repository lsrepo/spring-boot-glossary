---
term: Banner
---
The banner is the ASCII-art logo Spring Boot prints to the console at startup, generated from a `banner.txt` file on the [classpath](#classpath) if one exists, or a built-in default otherwise. It can be customized with placeholders like `${application.version}`, replaced with an image, or turned off entirely by setting `spring.main.banner-mode` to `off`.

```yaml
spring:
  main:
    banner-mode: off
```

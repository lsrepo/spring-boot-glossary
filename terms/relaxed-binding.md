---
term: Relaxed binding
---
Relaxed binding lets [`@ConfigurationProperties`](#configuration-properties) match an external property name to a Java field name even when their casing or word separators differ — so `my-app.display-name`, `MYAPP_DISPLAYNAME`, and `myApp.displayName` can all bind to the same `displayName` field. This is what makes kebab-case YAML keys, upper-snake-case environment variables, and camelCase Java fields all interchangeable without extra configuration.

```yaml
my-app:
  display-name: Demo # binds to displayName on MyAppProperties
```

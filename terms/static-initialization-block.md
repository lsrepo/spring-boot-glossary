---
term: Static vs. instance initializer blocks
sort: static initializer blocks
---
A `static { }` block runs once, the first time a class is loaded, before any instance is created — useful for one-time setup of static fields that a simple assignment can't express. An instance initializer block (`{ }` with no `static`) runs every time a constructor runs, right before the constructor's own body, after the superclass constructor has already completed — which makes the real, easy-to-miss initialization order: static blocks (once, at class-load time), then for each new instance: field initializers and instance blocks in source order, then the constructor body.

```java
class Config {
    static final Map<String, String> DEFAULTS;
    static {
        DEFAULTS = new HashMap<>(); // runs once when Config is first loaded
        DEFAULTS.put("timeout", "30");
    }

    { System.out.println("new instance being created"); } // runs on every "new Config()"

    Config() { System.out.println("constructor body"); }
}
```

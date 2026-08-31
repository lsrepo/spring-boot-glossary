---
term: Text blocks
---
A text block, delimited by `"""`, is a multi-line string literal that preserves formatting without a wall of escaped `\n` and `+` concatenation — its indentation is determined relative to the closing `"""`, which the compiler strips consistently across every line. They're plain `String` values with no special runtime type, which makes them a natural fit for embedding SQL, JSON, or HTML snippets directly in Java source.

```java
String json = """
        {
          "name": "%s",
          "active": true
        }
        """.formatted(name);
```

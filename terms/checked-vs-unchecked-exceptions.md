---
term: Checked vs. unchecked exceptions
sort: checked vs unchecked exceptions
---
A checked exception — anything extending `Exception` but not `RuntimeException` — must be declared in a method's `throws` clause or caught, and the compiler enforces it; an unchecked exception extending `RuntimeException` needs neither. The idea was to force callers to handle recoverable failures like a missing file, but checked exceptions clash badly with functional interfaces and lambdas, which can't declare checked exceptions — which is why most modern Java libraries, including Spring's own `DataAccessException` hierarchy, deliberately use unchecked exceptions instead.

```java
void readFile() throws IOException { /* checked: caller must catch or declare it */ }

void queryDatabase() {
    throw new DataAccessException("..."); // unchecked: Spring wraps SQLException as this
}
```

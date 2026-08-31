---
term: Java Platform Module System (JPMS)
sort: java platform module system
---
Introduced in Java 9, a module (declared in `module-info.java`) explicitly states which packages it `exports` for other modules to use and which modules it `requires`, giving strong encapsulation at the JVM level — a package not exported is genuinely inaccessible from outside the module, even via reflection, unlike the classpath's all-or-nothing visibility. Adoption across the ecosystem has been slow, though, since it requires every dependency in a chain to also be modularized correctly; most Spring Boot applications still run on the plain [classpath](#classpath) rather than the module path.

```java
// module-info.java
module com.example.orders {
    requires spring.context;
    exports com.example.orders.api; // only this package is visible to other modules
}
```

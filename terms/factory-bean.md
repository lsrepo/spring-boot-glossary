---
term: FactoryBean
sort: factorybean
---
A class implementing `FactoryBean<T>` isn't registered as a bean itself — it's a factory whose `getObject()` method produces the bean the [container](#application-context) actually hands out, which is useful when constructing an object needs logic too complex for a one-line `@Bean` method. The confusing part is the name's near-mirror of `BeanFactory`: asking the container for the `FactoryBean` by its bean name returns the *product* of `getObject()`, not the `FactoryBean` instance itself — you need to prefix the name with `&` to get the factory rather than what it makes.

```java
class ConnectionFactoryBean implements FactoryBean<Connection> {
    public Connection getObject() { return createComplexConnection(); }
    public Class<?> getObjectType() { return Connection.class; }
}

// context.getBean("connectionFactoryBean")   -> a Connection (the product)
// context.getBean("&connectionFactoryBean")  -> the ConnectionFactoryBean itself
```

---
term: Caching abstraction (@Cacheable)
sort: caching abstraction
---
Spring's caching abstraction lets you add caching to a method declaratively, without changing its body: `@Cacheable` returns the cached result on repeated calls with the same arguments and only runs the method on a cache miss, while `@CacheEvict` removes an entry when underlying data changes. A `CacheManager` bean supplies the actual store — an in-memory `ConcurrentHashMap` by default, or Redis/Caffeine/EhCache once configured — so switching cache providers doesn't touch any `@Cacheable` call site.

```java
@Cacheable("products")
Product findById(Long id) { /* only runs on a cache miss */ }

@CacheEvict("products")
void update(Product product) { /* invalidates the cached entry */ }
```

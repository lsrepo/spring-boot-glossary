---
term: BeanPostProcessor / BeanFactoryPostProcessor
sort: beanpostprocessor
---
A `BeanPostProcessor` hooks into every bean's construction, running custom logic just before and just after each bean's initialization callbacks — it's how Spring implements features like `@Autowired` processing and AOP [proxy](#proxy) creation internally, by wrapping the raw bean before handing it back to the container. A `BeanFactoryPostProcessor` runs earlier and operates on bean *definitions* rather than instances, letting it change configuration (like property placeholder resolution) before any bean is actually created. Both are container extension points most application code never needs, but understanding them explains a lot of what Spring's own annotations do "by magic."

```java
@Component
class TimingBeanPostProcessor implements BeanPostProcessor {
    public Object postProcessAfterInitialization(Object bean, String name) {
        System.out.println("Initialized: " + name);
        return bean; // could also return a wrapped proxy instead of the bean itself
    }
}
```

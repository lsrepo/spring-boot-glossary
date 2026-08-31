---
term: Optional / required=false injection
sort: optional required injection
---
By default, `@Autowired` fails startup with `NoSuchBeanDefinitionException` if no matching [bean](#bean) exists — Spring treats a dependency as mandatory unless told otherwise. Wrapping the injected type in `Optional<T>`, or setting `@Autowired(required = false)`, tells Spring that the dependency is genuinely optional, so the application starts successfully with an empty `Optional` (or a `null` field) instead, and the class is responsible for handling its absence explicitly rather than assuming it's always there.

```java
@Service
class NotificationService {
    private final Optional<SmsGateway> smsGateway; // fine if no SmsGateway bean exists at all

    NotificationService(Optional<SmsGateway> smsGateway) {
        this.smsGateway = smsGateway;
    }
}
```

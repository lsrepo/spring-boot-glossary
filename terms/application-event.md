---
term: Application event (@EventListener)
sort: application event
---
Spring's event system lets one part of the application publish a plain object through `ApplicationEventPublisher`, and any number of `@EventListener`-annotated methods elsewhere react to it, without the publisher knowing or caring who's listening. It's a way to decouple side effects — sending an email, invalidating a cache — from the code that triggers them, and a listener can run synchronously in the same [transaction](#transaction-propagation) or be marked `@Async` to run after the publishing method returns.

```java
record OrderPlaced(Long orderId) {}

@Service
class OrderService {
    private final ApplicationEventPublisher publisher;

    void placeOrder(Order order) {
        // ... save the order ...
        publisher.publishEvent(new OrderPlaced(order.getId()));
    }
}

@Component
class EmailNotifier {
    @EventListener
    void onOrderPlaced(OrderPlaced event) {
        // sends a confirmation email, fully decoupled from OrderService
    }
}
```

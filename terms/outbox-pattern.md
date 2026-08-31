---
term: Outbox pattern
---
Writing to a database and separately publishing a message about that write (e.g. to Kafka) isn't atomic — a crash between the two leaves the database updated but the message never sent, or vice versa. The outbox pattern fixes this by writing the event to an "outbox" table in the *same* local [transaction](#transaction-propagation) as the business data, then a separate process reads that table and publishes each row to the message broker, retrying until it succeeds — turning an unreliable two-system write into one atomic database transaction plus a reliably-retried publish step.

```java
@Transactional
void placeOrder(Order order) {
    orderRepository.save(order);
    outboxRepository.save(new OutboxEvent("OrderPlaced", order.getId())); // same transaction, same commit
    // a separate poller publishes unpublished outbox rows to Kafka afterward
}
```

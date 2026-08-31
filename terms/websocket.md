---
term: Spring WebSocket / STOMP
sort: spring websocket stomp
---
A WebSocket is a single, long-lived, full-duplex TCP connection — unlike HTTP, either side can push a message at any time with no new request needed, which is what a request/response protocol can't do without polling. Spring's WebSocket support layers STOMP (a lightweight messaging sub-protocol) on top, adding pub/sub semantics — clients subscribe to a destination like `/topic/orders`, and the server broadcasts to every subscriber — instead of every application reinventing message framing and routing over a raw socket.

```java
@Controller
class OrderUpdatesController {
    @MessageMapping("/orders/{id}/status")
    @SendTo("/topic/orders/{id}")
    OrderStatus updateStatus(@DestinationVariable Long id, StatusUpdate update) {
        return process(id, update); // pushed to every client subscribed to that topic
    }
}
```

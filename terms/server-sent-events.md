---
term: Server-Sent Events (SSE)
sort: server sent events
---
Server-Sent Events push a one-way stream of updates from server to client over a single long-lived HTTP connection — simpler than a [WebSocket](#websocket) because it's plain HTTP with automatic browser-side reconnection built in, but one-directional only, which makes it a good fit for things like a live progress feed or notification stream where the client never needs to talk back over the same connection. Spring MVC returns one as a `SseEmitter`, or WebFlux as a `Flux<ServerSentEvent<T>>`, streaming events as they occur rather than the client polling for them.

```java
@GetMapping(value = "/orders/{id}/events", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
SseEmitter streamOrderEvents(@PathVariable Long id) {
    SseEmitter emitter = new SseEmitter();
    orderEventBus.subscribe(id, event -> emitter.send(event)); // pushed to the client as they happen
    return emitter;
}
```

---
term: Distributed tracing (Micrometer Tracing)
sort: distributed tracing
---
A single user request often fans out across several services, and distributed tracing stitches those separate calls back into one logical timeline by propagating a shared trace ID through every hop — each individual step becomes a "span" with its own ID, parent span, and duration, together forming a tree that shows exactly where the total latency went. Micrometer Tracing (successor to Spring Cloud Sleuth) instruments this automatically for common Spring components and exports the result to a backend like Zipkin or Jaeger for visualization.

```yaml
management:
  tracing:
    sampling:
      probability: 1.0 # trace every request; lower this in production to reduce overhead
```

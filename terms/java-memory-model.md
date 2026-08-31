---
term: Java Memory Model (volatile / happens-before)
sort: java memory model
---
The Java Memory Model defines what visibility guarantees one thread has into another thread's writes — without it, a compiler or CPU is free to reorder or cache operations in ways that are invisible and legal in a single thread but break multi-threaded code in ways that are notoriously hard to reproduce. `volatile` guarantees that a write to a field becomes immediately visible to every thread that reads it afterward (a "happens-before" edge), but it does not make compound operations like `count++` atomic — for that you still need `synchronized` or an `AtomicInteger`.

```java
private volatile boolean running = true; // visibility guaranteed

void stop() { running = false; }          // written by one thread

void loop() {
    while (running) { /* ... */ }         // read by another thread — sees the write promptly
}
```

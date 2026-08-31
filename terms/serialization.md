---
term: Serialization (transient, serialVersionUID)
sort: serialization
---
Implementing `Serializable` lets an object be converted to a byte stream and reconstructed later — across a network, or written to disk — using Java's built-in reflection-based mechanism. `transient` marks a field to be skipped entirely during serialization (for a password, a cache, or anything that can't or shouldn't survive the round trip), and `serialVersionUID` is a version stamp you declare explicitly; without it, the JVM generates one from the class's structure, so a trivial code change on one side can silently make previously-serialized objects unreadable on the other.

```java
class Session implements Serializable {
    private static final long serialVersionUID = 1L; // pin the version explicitly

    private String userId;
    private transient String cachedToken; // never serialized — recomputed after deserialization
}
```

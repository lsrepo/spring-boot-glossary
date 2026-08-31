---
term: HashMap internals (buckets, treeification)
sort: hashmap internals
---
A `HashMap` stores entries in an array of buckets, picking a bucket from a key's `hashCode()`; multiple keys landing in the same bucket (a collision) used to be stored as a linked list, checked one by one with `equals()`. Since Java 8, a bucket that accumulates too many collisions (8 by default) converts that list into a red-black tree, turning worst-case lookup from O(n) into O(log n) — a defense against both bad hash functions and deliberately crafted hash-collision attacks. This is also exactly why the [equals()/hashCode() contract](#equals-hashcode-contract) matters: a broken `hashCode()` puts everything in one bucket and a broken `equals()` breaks lookups even when hashing is fine.

```java
Map<String, Integer> map = new HashMap<>(); // starts with 16 buckets, resizes as it fills
map.put("key", 1); // bucket = hash("key") % capacity; collisions chain, then treeify if dense enough
```

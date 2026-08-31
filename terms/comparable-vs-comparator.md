---
term: Comparable vs. Comparator
sort: comparable vs comparator
---
`Comparable<T>` is implemented by the class itself and defines that type's one "natural" ordering via `compareTo()` — what `Collections.sort()` uses with no extra arguments. `Comparator<T>` lives outside the class entirely and can define any number of alternative orderings without touching the class's source, which is the only option when you don't own the class, need multiple different sort orders, or want to compose several fields into one comparison.

```java
class Person implements Comparable<Person> {
    String name; int age;
    public int compareTo(Person other) { return name.compareTo(other.name); } // natural order: by name
}

// An external, alternative ordering — no changes to Person needed
Comparator<Person> byAge = Comparator.comparingInt(p -> p.age);
people.sort(byAge.thenComparing(p -> p.name));
```

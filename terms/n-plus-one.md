---
term: N+1 query problem
sort: n plus one query problem
---
The N+1 problem happens when fetching a list of parent entities triggers one query for the parents, then a lazy-loaded association fires one additional query per parent to fetch its children — 1 + N queries where 1 would do. It's easy to introduce accidentally with JPA/Hibernate's default lazy [scope](#scope) for collections, and it only shows up under real data volume, which is why it's a favorite interview question. Fixes include a `JOIN FETCH` in the query, `@EntityGraph`, batch fetching, or projecting straight to a [DTO](#dto).

```java
// Triggers 1 query for posts, then N queries — one per post — for comments
List<Post> posts = postRepository.findAll();
posts.forEach(p -> p.getComments().size());

// Fixed: one query total, via a fetch join
@Query("select p from Post p join fetch p.comments")
List<Post> findAllWithComments();
```

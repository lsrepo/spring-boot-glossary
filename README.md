# Java & Spring Boot Glossary

A static glossary page, styled after [Python's glossary](https://docs.python.org/3/glossary.html), covering
core Java/Spring Boot terms. Each entry is a short definition with a collapsible code example.

## Adding a term

Create a new file in `terms/`, e.g. `terms/my-term.md`:

```markdown
---
term: My Term
---
A short, plain-language definition. Link to other entries with `[label](#slug)`,
where `slug` is another term file's name (without `.md`).

​```java
// one minimal, runnable code example
​```
```

Optional frontmatter fields:

- `sort` — override how the term alphabetizes (e.g. `@SpringBootApplication` sorts as `spring boot application`)

Then rebuild:

```bash
npm run build
```

This regenerates `index.html`, which is fully self-contained (CSS and JS inlined) and can be opened
directly in a browser or hosted anywhere as a static file.

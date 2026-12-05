# Tiny {{var}} templater

Render {{name}} placeholders from a data object — dependency-free.

TypeScript Templater uses only the typescript standard library; there is no service or dependency to install.

```
templater.ts
```
Run the TypeScript Templater test next to the implementation for concrete examples.

## Common questions

**Why is there no client library in the dependencies?**  
One is not needed: the call is a single HTTPS call inside `templater.test.ts`, and `npx tsx` is the only tooling involved. For a templater example that is the entire dependency story.

**Is this meant to be a library?**  
No — it is a worked example. Lift the parts you need rather than depending on it.

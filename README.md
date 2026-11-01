# Tiny {{var}} templater

Render {{name}} placeholders from a data object without pulling in a massive dependency tree. We will have to patch and audit that tree for the next decade. If I were writing this in Go I would just lean on `text/template`. Since we are operating in TypeScript here, the implementation relies strictly on the standard library to keep our supply chain surface area small.

```
templater.ts
```
Execute the test suite adjacent to the core implementation. You need to verify the actual runtime behavior and capacity limits instead of guessing at the edge cases.

## Common questions

**Why is there no client library in the dependencies?**  
Pulling in a third-party SDK for a trivial HTTP request violates our buy-versus-build threshold. The build cost is just wrapping the native fetch API. The network call is a single HTTPS request inside `templater.test.ts`, and `npx tsx` handles the execution. Adding an external client to format a URL increases our blast radius and on-call pager duty for zero measurable gain in throughput.

**Is this meant to be a library?**  
Treat this strictly as a reference architecture. Do not install it as a consumable package into your production pipeline. Copy the specific functions you need into your own repository. This way you retain full control over the versioning and avoid inheriting breaking changes when the original maintainers refactor their internal state management.
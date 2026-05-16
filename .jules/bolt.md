## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - Pre-calculate constraints to eliminate Firebase N+1 queries
**Learning:** In order to solve N+1 database read patterns in Firebase without introducing memory bottlenecks from fetching entire collections, pre-calculate the exact paths needed (e.g. only affected winning users) and fetch them concurrently before the loop.
**Action:** Always pre-filter loops affecting Firebase updates. Use `Promise.all` on just those specific filtered paths, instead of making synchronous queries inside the iteration or pulling down global state to avoid sequential reads.

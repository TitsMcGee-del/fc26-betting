## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Anti-pattern: Chained Array Methods in O(N²) Operations]
**Learning:** Using chained array methods like `.filter().map().reduce()` inside high-frequency or O(N²) codebase operations (such as bulk pairing logic like `generateGroupMatches`) creates significant performance bottlenecks due to intermediate array allocation and garbage collection overhead.
**Action:** Replace chained array methods with single optimized `for` loops inside critical data-processing operations to eliminate memory bottlenecks and speed up execution.

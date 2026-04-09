## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2026-04-09 - [N+1 Query Optimization in checkParlays]
**Learning:** Sequential await calls inside nested loops for NoSQL databases (like Firebase) create severe performance and memory bottlenecks, known as N+1 query patterns. Avoid fetching entire collections; instead, pre-calculate the required paths and fetch them concurrently using Promise.all.
**Action:** Use a two-pass strategy: first pass identifies required document IDs, fetch them concurrently, then perform the processing loop.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [N+1 Query Elimination in Outright Settlement]
**Learning:** Sequential database reads inside loops fetching unnecessary data (e.g., getting credits for losing users) significantly degrade performance.
**Action:** When processing batch operations, pre-filter the required entities (e.g., winning users) and use `Promise.all` to fetch only necessary data concurrently before iterating.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-07-26 - [Firebase N+1 Query Optimization in Outright Markets]
**Learning:** Avoid fetching user credits inside a `for...of` loop when settling markets. This creates an N+1 database read pattern and memory bottleneck.
**Action:** Pre-calculate winning users first and fetch only their credits concurrently using `Promise.all` before applying payouts. This eliminates N+1 reads and significantly improves performance.

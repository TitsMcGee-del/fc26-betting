## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Firebase N+1 Query Optimization in Loops]
**Learning:** Performing sequential `db.ref().once('value')` queries inside `for` or `map` loops to fetch user credits when calculating payouts causes significant latency (N+1 bottleneck) and blocks the main execution flow while waiting for network responses.
**Action:** Always use a two-pass strategy for batch updates involving relational lookups: First, iterate to collect required keys (like user IDs) and calculate non-dependent intermediate states. Second, use `Promise.all` to fetch all necessary data concurrently. Finally, apply the fetched state to the update payload and execute a single `db.ref().update()` operation.

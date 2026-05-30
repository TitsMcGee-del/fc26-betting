## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [N+1 Firebase Query Optimization]
**Learning:** Sequential Firebase reads inside nested loops (e.g., fetching user credits for each winning parlay sequentially) cause N+1 query bottlenecks that block the main thread and significantly increase settlement latency.
**Action:** Use a two-pass approach to eliminate N+1 queries. First, collect distinct lookup keys into a `Set`. Fetch all required data concurrently using `Promise.all()`, then execute the updates in a second pass referencing the pre-fetched data. Ensure subsequent updates to the same key correctly read from the running `updates` object to preserve accumulated state.

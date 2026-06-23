## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [N+1 Query Optimization in Loops]
**Learning:** In Firebase (or similar NoSQL DBs), sequentially awaiting `db.ref().once('value')` inside nested loops over collections (like users and parlays) causes severe N+1 network latency bottlenecks.
**Action:** Utilize a multi-pass strategy: First pass to collect unique IDs into a `Set`. Second pass to concurrently fetch all required data using `Promise.all`. Third pass to apply the logic synchronously using the pre-fetched data. Always add existence checks against intermediate payload objects (e.g., `updates`) when calculating running totals within the final pass to ensure correctness.

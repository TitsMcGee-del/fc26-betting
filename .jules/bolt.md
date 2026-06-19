## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [N+1 Query Elimination in Payout Calculation]
**Learning:** Checking dynamic logic inside deeply nested iterations often leads to N+1 database read problems, causing bottlenecks when a single event affects many objects.
**Action:** Use a two-pass strategy: first process synchronous state and collect a Set of affected primary keys (e.g. user IDs), then fetch the required data for those keys concurrently using `Promise.all()`, and finally process the second pass using the fetched data.

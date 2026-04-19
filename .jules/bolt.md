## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [N+1 Query Elimination in Firebase Realtime DB]
**Learning:** Sequential Firebase Realtime Database reads inside nested loops (like checking user credits while iterating parlays) cause severe latency due to N+1 queries.
**Action:** Use a two-pass approach: first, gather all unique paths needed (e.g., user IDs) using a `Set`. Then, fetch them concurrently with `Promise.all()`. Finally, use the pre-fetched data in the second pass to calculate updates.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Firebase N+1 Query Optimization]
**Learning:** Iterating through a collection (like bets or parlays) and performing an individual `await db.ref(...).once('value')` for each item (e.g., to get user credits) causes a massive N+1 performance bottleneck, scaling linearly with user count.
**Action:** Always pre-fetch the entire necessary collection (e.g., all users) at the start of the function using `Promise.all` or a single `once('value')`, then perform lookups in memory.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - Firebase N+1 Read Optimization
**Learning:** During outright market settlement, fetching user credits individually inside a loop for all bets (winning and losing) creates an O(N) network bottleneck (N+1 query pattern), dramatically slowing down execution and wasting reads.
**Action:** Always pre-calculate the affected entities (e.g., winning users) in a first pass, then use `Promise.all` to fetch only those necessary records concurrently before a second pass to construct the update payload.

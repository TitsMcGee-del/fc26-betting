## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Firebase N+1 Queries in Backend Calculation]
**Learning:** Performing sequential `await db.ref(...).once('value')` calls inside a loop (e.g., iterating through all bets to update credits) creates a severe N+1 database bottleneck, multiplying network latency by the number of iterations.
**Action:** Always filter affected items outside the loop and use `Promise.all` to fetch required secondary data concurrently before processing the final logic loop.

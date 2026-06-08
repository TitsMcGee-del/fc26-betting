## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-06-08 - [Firebase N+1 Query Optimization in Parlay Validation]
**Learning:** In the `checkParlays` function, fetching user credits sequentially inside nested loops to process payouts caused significant N+1 read bottlenecks, leading to severe slowdowns during mass parlay settlement.
**Action:** Implemented a two-pass strategy: loop through pending parlays to gather winning users into a Set, fetch all unique users' credits concurrently via `Promise.all`, then process the payouts. This dramatically reduces network calls and ensures timely evaluation and reliable state updates.

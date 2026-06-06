## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [N+1 Query Bottleneck in Settlement Loops]
**Learning:** Using `await db.ref(...).once('value')` inside loops (e.g., settling bets for many users) causes severe N+1 database read bottlenecks.
**Action:** Always filter the collections to the minimum required dataset (e.g., only winning users) and use `Promise.all()` to prefetch related data concurrently before running the actual update loop.

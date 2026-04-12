## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-18 - Firebase N+1 Reads in Match Settlements
**Learning:** In vanilla JS Firebase applications, performing sequential `db.ref().once('value')` calls inside loops (like settling multiple bets or parlays for a single match) creates massive performance bottlenecks as the user base grows. Simply loading the entire collection is a memory anti-pattern.
**Action:** Pre-calculate the exact paths needed (affected user IDs), fetch only those specific paths concurrently using `Promise.all` before entering the processing loop, and cache them locally for the second pass to compute the updates object.

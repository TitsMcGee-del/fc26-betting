## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Firebase N+1 Query Optimization in Loops]
**Learning:** In the outright market payout flow, looping over all bets and awaiting sequential `db.ref.once('value')` to fetch user credits caused significant N+1 read latency delays. Because outright bets are one per user, the participant list provides unique IDs to query.
**Action:** To optimize N+1 queries during market settlements, first filter for only winning participant IDs, then use `Promise.all` to fetch their required state (like credits) concurrently before building the final Firebase `updates` payload.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-01 - Optimizing Firebase N+1 Reads in Outright Market Settlement
**Learning:** In outright bet settlements (and similar NoSQL processing loops), iterating through all entries and sequentially fetching data for each user creates a massive O(N) network bottleneck. Fetching all user data upfront is also a memory anti-pattern.
**Action:** When settling bets or applying conditional updates across a collection, first iterate/filter locally to identify the exact subset of affected keys (e.g., winning users). Then, use `Promise.all` to fetch only those specific paths concurrently before applying the updates in a final loop.

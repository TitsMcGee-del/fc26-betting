## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [N+1 Query Optimization in Firebase Realtime DB loops]
**Learning:** Performing `await db.ref(...).once('value')` inside nested loops over large collections (like all active parlays) causes severe sequential blocking and N+1 query latency spikes in Firebase apps without offline persistence enabled.
**Action:** Extract all required lookup keys (like user IDs) during a first, non-blocking pass, and use `await Promise.all(keys.map(...))` to pre-fetch required individual data paths concurrently before the second execution pass.

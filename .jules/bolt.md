## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [N+1 Firebase Queries]
**Learning:** Sequential `db.ref().once('value')` queries inside loops (N+1 reads) for high-frequency operations like payout assignment create significant performance bottlenecks and network overhead.
**Action:** Replace in-loop sequential database reads with a 2-pass strategy: first, group all necessary lookup keys; second, fetch their data concurrently using `Promise.all` before executing the loop's mutation logic.

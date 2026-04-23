## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Firebase N+1 Promise.all Optimization]
**Learning:** Sequential `await` calls inside loops mapping over Firebase snapshots cause extreme N+1 query bottlenecks during match settlements, leading to long delays.
**Action:** Always pre-calculate the affected entity IDs in a synchronous loop, fetch their required states concurrently using `Promise.all`, and then perform a second synchronous loop to construct the update object.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Set vs Array lookup in loop]
**Learning:** Checking for duplicates using an O(N) array scan (like `Array.some()`) inside an already nested loop causes O(N*M) complexity. Even with a moderately sized dataset, this severely impacts execution time.
**Action:** Pre-compute a snapshot `Set` of composite string keys before the loop and use `Set.has()` to drop the complexity to O(1) per check, dramatically speeding up bulk operations.

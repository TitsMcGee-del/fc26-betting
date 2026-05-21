## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Multiple Array Filters Over Same Dataset]
**Learning:** Chaining array methods like `.filter()` or `.find()` repeatedly over the same collection creates severe CPU and garbage collection overhead in O(N) operations inside high-frequency render loops.
**Action:** Consolidate multiple iterations into a single O(N) pass, maintaining references or counts. Note: Avoid doing this on logic that mutates the state sequentially.

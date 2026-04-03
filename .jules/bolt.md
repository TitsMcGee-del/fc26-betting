## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Avoid Array Method Chaining in Render Loops]
**Learning:** Chaining array methods like `.filter().map().reduce()` creates intermediate arrays, resulting in high garbage collection overhead and CPU spikes when used in frequently called O(N) operations (e.g., render loop calculations).
**Action:** Replace chained array methods with a single optimized `for` loop to eliminate intermediate array allocations and improve performance in high-frequency functions.

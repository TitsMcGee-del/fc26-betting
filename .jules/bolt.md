## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Array Allocation in Loops]
**Learning:** Chaining array methods like `.filter().map().reduce()` in high-frequency functions (like calculating scores for a large list) creates multiple intermediate arrays and forces multiple iterations over the same data.
**Action:** Replace chained array methods with a single, highly optimized `for` loop to compute the result directly, reducing garbage collection and CPU overhead in O(N) operations inside render loops.

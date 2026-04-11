## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - Array Method Chaining Overhead in Render Loops
**Learning:** Chained array methods like `.filter().map().reduce()` create multiple intermediate arrays, leading to significant garbage collection and CPU overhead in O(N) operations inside high-frequency render loops (e.g., `calcStrength`).
**Action:** Replace chained array methods with a single optimized `for` loop to eliminate intermediate array allocations, especially when called repeatedly within UI updates.

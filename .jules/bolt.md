## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Array Chaining Overhead in Render Loops]
**Learning:** In vanilla JS apps, using chained array methods (e.g., `.filter().map().reduce()`) inside high-frequency functions or loops (like `calcStrength` called during rendering or odds generation) creates significant CPU overhead and garbage collection thrashing due to creating intermediate arrays.
**Action:** Replace chained array methods with a single optimized `for` loop for critical path functions to eliminate intermediate object allocations and improve performance, especially when there's no virtual DOM to batch updates.

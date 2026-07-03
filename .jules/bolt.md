## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Array Iteration Optimization]
**Learning:** Re-iterating over large arrays multiple times (e.g., using multiple `.filter()` or `.find()` calls on the same data source) causes performance overhead.
**Action:** Consolidate multiple array method calls into a single-pass `for...of` loop, ensuring behaviors of `.find()` are accurately replicated using existence checks (e.g., `if (condition && !target)`).

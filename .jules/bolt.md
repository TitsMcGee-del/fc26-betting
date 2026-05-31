## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-25 - [O(N) Render Optimization]
**Learning:** To reduce garbage collection and CPU overhead in O(N) operations inside high-frequency render loops or calculations, chained array methods (like `.filter()`) or multiple consecutive array iterations on the same collection should be replaced with a single, consolidated `for...of` loop.
**Action:** When refactoring multiple `.filter()` or `.find()` passes, use a single `for...of` loop that categorizes items into arrays and mimics `.find()` using existence checks (`if (condition && !targetObj)`).

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-12-03 - [Consolidating consecutive Object.values filter/find calls]
**Learning:** In vanilla JS apps, chaining multiple array iterations (like `.filter()` and `.find()`) over the same object values (e.g., `Object.values(matches)`) inside a rendering function creates unnecessary CPU overhead and garbage collection, especially during high-frequency renders.
**Action:** Replace consecutive array iterations over the same collection with a single, unified `for...of` loop to group data in one pass. Add existence checks (e.g., `if (condition && !targetObj) targetObj = item`) to mimic `.find()` behavior safely without mutating the original loop structure.

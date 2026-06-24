## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-06-24 - [O(N) Render Optimization]
**Learning:** Consolidating multiple array iterations (like chained `.filter()` and `.find()`) into a single `for...of` loop significantly reduces garbage collection and CPU overhead in high-frequency read-only rendering paths.
**Action:** When extracting grouped data from an object mapping, use a single-pass `switch` or `if/else` block inside a `for...of Object.values(obj)` loop rather than multiple distinct array traversal methods.

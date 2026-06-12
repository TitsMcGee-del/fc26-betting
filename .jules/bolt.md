## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-12 - [Array Iteration Optimization]
**Learning:** In vanilla JS apps, chaining multiple `.filter()` or `.find()` array methods over the same array within high-frequency render loops (like `renderBracketView`) causes significant garbage collection overhead and repeated O(N) traversals.
**Action:** Replace multiple chained or consecutive array iterations over the same collection with a single, consolidated `for` or `for...of` loop to group objects in one pass.

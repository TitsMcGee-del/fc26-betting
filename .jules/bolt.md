## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [O(N) Optimization for List Iteration]
**Learning:** In vanilla JS apps, chaining multiple `.filter()` and `.find()` calls on the same collection inside a render function results in $O(k \cdot N)$ passes and unnecessary object creation.
**Action:** Consolidate multiple object/array iterations into a single `for...of` pass to achieve true $O(N)$ performance, especially in high-frequency rendering logic like `renderBracketView`. Ensure `.find()` behavior is mimicked correctly by checking if a target is already populated before assignment.

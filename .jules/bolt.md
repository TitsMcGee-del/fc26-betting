## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Array Iteration Consolidation in renderBracketView]
**Learning:** In `renderBracketView` within `index.html`, executing 8 separate array methods (`.filter()` and `.find()`) over `Object.values(matches)` was inefficient for rendering, especially on high-frequency UI updates. Consolidating this into a single `for...of` loop provided a measurable ~8x reduction in calculation time inside the test runner (from ~368ms to ~43ms over 1000 iterations).
**Action:** When filtering or finding multiple subsets of elements from the same large primary object/array inside a UI rendering loop, consolidate them into a single read-only pass using `for...of` to reduce redundant processing overhead.

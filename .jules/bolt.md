## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-19 - Consolidated Loop for O(N) Array Operations
**Learning:** In the `renderBracketView` function, multiple sequential `.filter()` and `.find()` calls on `Object.values(matches)` caused O(N * 8) iterations.
**Action:** Consolidate these operations into a single `for...of` loop to group elements in one pass. This reduces multiple O(N) operations to a single O(N) operation, significantly reducing overhead inside the render loop without mutating data.

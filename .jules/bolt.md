## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Consolidating array iterations in render functions]
**Learning:** In vanilla JS apps, re-rendering functions like `renderBracketView` can trigger multiple O(N) array traversals across the same dataset (e.g., chained `.filter()` or `.find()` calls on `Object.values()`).
**Action:** When an object collection is passed repeatedly for grouping, consolidate the separate passes into a single `for...of` loop. Ensure you mimic `.find()` exactly by checking existence before assigning (e.g., `&& !fin`) to prevent subsequent matches from overwriting the first match.

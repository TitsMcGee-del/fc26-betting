## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Array Iteration Consolidation in Render Loops]
**Learning:** Performing multiple `.filter()` or `.find()` operations on the same data set inside high-frequency render loops (like `renderBracketView`) causes significant redundant iteration overhead. For example, filtering by different stages causes O(8N) time complexity.
**Action:** Consolidate multiple object/array scans into a single `for...of` loop pass when extracting groups of items. Ensure the single pass completely populates all target arrays and correctly mimics `.find()` by checking for existence (e.g. `!fin`) before assigning.

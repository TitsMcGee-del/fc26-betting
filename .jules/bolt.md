## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Avoid Multiple Array Iterations in Render Loops]
**Learning:** Found an O(N) optimization opportunity by consolidating chained or multiple `.filter()` and `.find()` array methods into a single `for...of` loop in a frequent render function (`renderBracketView`). This prevents unnecessary memory allocations and redundant data scans.
**Action:** Always scan rendering functions for redundant `Object.values().filter()` patterns across the same dataset, and replace them with a unified single-pass loop when creating display groupings.

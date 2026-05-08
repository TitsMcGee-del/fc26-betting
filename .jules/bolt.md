## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-08 - [Group array filters in single pass to reduce O(N) ops]
**Learning:** Multiple array filters combined with `Object.values()` cause repeated array allocations and O(N) operations in render loops. Grouping elements in a single `for...of` loop can reduce these costs significantly (up to ~86% faster).
**Action:** When filtering a static collection multiple times to categorize items, group them with a single loop and a hash map/object instead.

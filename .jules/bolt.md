## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-05-26 - [Single-Pass Array Grouping]
**Learning:** Sequential calls to `.filter()` and `.find()` on the same large array (e.g., iterating `Object.values(matches)` 8 times to group bracket stages) incur significant O(N) overhead in high-frequency render loops.
**Action:** Replace multiple sequential `.filter()` and `.find()` chains with a consolidated single-pass `for...of` loop. For `.find()` equivalents, include a `!targetMatch` existence check within the loop to correctly capture only the first matching item.

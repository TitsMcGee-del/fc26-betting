## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Single-Pass Array Grouping]
**Learning:** In vanilla JS apps, chaining or repeatedly calling array methods like `.filter()` or `.find()` on the same data set for rendering (e.g., in `renderBracketView`) causes significant CPU overhead because it iterates over the collection multiple times ($O(k \cdot N)$).
**Action:** Consolidate multiple iterations into a single `for...of` loop ($O(N)$) to group or extract necessary data in one pass, especially inside functions called frequently during renders.

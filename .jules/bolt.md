## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-09 - [Render Bracket Loop Consolidation]
**Learning:** Re-rendering views like `renderBracketView` on frequent state changes causes unnecessary GC pressure and CPU overhead when iterating over identical, large collections repeatedly using chained or sequential array methods (like multiple `.filter()` calls).
**Action:** Consolidate multiple sequential read-only array iterations (like 8 separate filters/finds) into a single, unified `for...of` loop when extracting different derived subsets from the same data source. Ensure to perfectly mock `.find()` behavior by using `&& !target` conditionals to prevent overwriting matches.

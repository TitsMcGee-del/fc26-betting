## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-17 - [renderBracketView Multiple Iterations Optimization]
**Learning:** In `renderBracketView`, using multiple `Object.values(matches).filter()` calls sequentially across the same object to group matches by stage caused 8 unnecessary full O(N) passes through the matches dataset.
**Action:** When grouping objects or extracting items from a single collection into multiple categories, replace sequential `filter()` or `find()` array methods with a single consolidated `for...of` loop to eliminate redundant passes and reduce CPU overhead.

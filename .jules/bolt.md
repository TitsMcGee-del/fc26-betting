## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-25 - [O(n) Array Consolidation in Views]
**Learning:** In vanilla JS apps, repeatedly using `Object.values(obj).filter()` for categorizing items on every render significantly impacts performance due to array instantiation and redundant loop execution.
**Action:** When categorizing a data object into multiple sub-arrays, combine them into a single `for (const val of Object.values(obj))` loop. If mimicking `.find()`, add an existence check (`!var`) to stop subsequent matches from overwriting the first match found.

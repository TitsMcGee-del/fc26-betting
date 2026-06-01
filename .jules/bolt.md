## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Array Iteration Optimization in Render Loops]
**Learning:** In high-frequency render functions like `renderBracketView`, using multiple chained or consecutive array methods (`.filter()`, `.find()`) over the same large dataset (e.g., `Object.values(matches)`) creates an O(M * N) overhead with excessive garbage collection.
**Action:** When categorizing or grouping data from a primary source, consolidate the operations into a single-pass `for...of` loop (O(N)). For `.find()` equivalents, use an existence check (`if (condition && !targetObj) targetObj = item`) to perfectly mimic behavior and prevent subsequent matches from overwriting the first match.

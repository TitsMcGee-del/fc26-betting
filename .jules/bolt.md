## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - Consolidating multiple read iterations
**Learning:** When grouping or filtering the same primary array multiple times into distinct sets (e.g., categorizing bracket stages), performing chained or multiple `filter()` calls creates an O(K*N) bottleneck. However, this consolidation strategy can ONLY be safely applied to read-only views like `renderBracketView`. Applying it to mutation functions (like `checkBracketProgression`) causes severe logic regressions because subsequent checks in those functions rely on the intermediate state updates made during earlier stages.
**Action:** Always verify if a function mutates state between data checks before consolidating its iterations. If it's a pure read view (like rendering), replace multiple `filter/find` calls on the same collection with a single pass using a `for...of` loop.

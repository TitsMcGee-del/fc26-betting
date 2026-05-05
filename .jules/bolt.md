## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-23 - State Mutation Pitfalls in Array Iteration Consolidation
**Learning:** Consolidating multiple `O(N)` array `.filter()` calls into a single `O(N)` grouped pass at the top of a function is a standard performance optimization, but it fails catastrophically if the function contains intermediate logic that *mutates* the state being queried. In `checkBracketProgression`, Quarter-Final logic resolved pending statuses, which the later Semi-Final `.filter()` calls depended on. Hoisting all reads to the top broke the cascading progression logic.
**Action:** When converting multiple chained array iterations into a single grouped pass, strictly limit the refactor to "pure" read-only presentation functions (like `renderBracketView`) or ensure absolutely no state mutation occurs between the original read locations.

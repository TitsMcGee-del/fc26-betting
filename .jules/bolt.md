## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2026-05-13 - O(N) optimizations for read-only rendering loops
**Learning:** Consolidating multiple array methods (e.g. 8 separate `filter`/`find` passes) into a single `for...of` loop provides massive performance improvements in high-frequency rendering functions like `renderBracketView` by drastically reducing loop overhead, array allocations, and garbage collection.
**Action:** When optimizing read-only DOM logic that maps or filters an array multiple times, extract the iterations into a single grouping loop. Be careful applying this to logic that mutates state between reads, but for pure rendering functions it is a highly effective, safe optimization.

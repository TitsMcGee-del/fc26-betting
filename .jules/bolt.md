## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Bracket Rendering Optimization]
**Learning:** Consolidating multiple `Object.values().filter()` and `.find()` chained calls into a single `for...of` loop over a read-only array significantly reduces CPU and GC overhead, making operations O(N) rather than O(N*8). This avoids mutating state and relies on grouping local variables to optimize processing.
**Action:** Always look to combine multiple iterations over the same collection, especially when populating disparate render groups, to streamline high-frequency renders without risking state-mutation bugs.

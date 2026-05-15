## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Array Iteration Consolidation in Render Loops]
**Learning:** Consolidating multiple `Object.values().filter()` iterations into a single O(N) `for...of` pass yields significant performance gains (up to ~7x faster in benchmarks). However, this optimization is only safe for "read-only" data projections like render views. Applying this to sequential data mutation logic (e.g., `checkBracketProgression`) will break the app because later stages in the function depend on state changes triggered in earlier stages of that same function.
**Action:** Always restrict O(N) consolidation optimizations to pure read-only functions. When encountering consecutive `.filter()` calls, verify the logic does not contain interdependent state mutations before refactoring.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Single Pass Array Iteration Optimization]
**Learning:** In vanilla JS apps, repeated uses of `Object.values(obj).filter()` or `.find()` inside rendering functions creates redundant array allocations and unnecessary O(N) passes.
**Action:** Consolidate multiple reads over the same dataset into a single O(N) `for...of` loop, effectively turning 8 N-passes into 1 pass and 1 array allocation instead of 8. Ensure `.find()` emulation perfectly captures the first match and prevents overwriting by later iterations using `!targetVar` existence checks.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-02-24 - [Input Event Calculation Caching]
**Learning:** Decoupling O(N) calculations (like reducing an array) from high-frequency input handlers by caching the result during state mutation events makes the input response O(1).
**Action:** When an input handler depends on derived state from a collection, cache that derived state whenever the collection changes, rather than recalculating it on every input event.

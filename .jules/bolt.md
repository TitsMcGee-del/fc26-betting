## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [O(1) Set Lookups in Data Generation]
**Learning:** In data generation functions that iterate over combinations to check for existence (e.g., `generateGroupMatches`), using `Array.some()` inside nested loops causes severe O(n^2) performance degradation as data grows.
**Action:** Always precompute a `Set` of unique identifiers (e.g., match pair strings) *before* the loop, turning the duplicate check into an O(1) operation.

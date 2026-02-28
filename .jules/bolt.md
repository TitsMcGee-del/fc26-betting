## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-02-28 - [O(1) Pre-calculation Optimization]
**Learning:** When performing O(N) lookups inside an O(N^2) double-loop (e.g. creating match permutations), the resulting O(N^3) time complexity causes noticeable blocking on the frontend.
**Action:** Pre-calculate the comparison collection into a `Set` using unique identifiers before entering the loops to achieve O(1) inner-loop lookup times, effectively returning the algorithm to O(N^2) complexity.

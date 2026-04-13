## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Array Chaining Overhead]
**Learning:** Chained array methods (`.filter().map().reduce()`) in frequently called calculation functions (like `calcStrength` used in rendering and odds generation) create measurable garbage collection and CPU overhead due to intermediate array allocations.
**Action:** Replace multi-pass array chains with a single optimized `for` loop in high-frequency paths to eliminate temporary allocations.

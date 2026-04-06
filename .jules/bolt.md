## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [calcStrength Array Chaining Optimization]
**Learning:** Chained array methods like `.filter().map().reduce()` inside high-frequency render loops or frequently called functions create unnecessary intermediate arrays, leading to O(N) iteration duplication and increased garbage collection overhead, which causes noticeable latency.
**Action:** Replace chained array methods with a single optimized `for` loop in performance-critical calculations like `calcStrength` to minimize memory allocation and execution time.

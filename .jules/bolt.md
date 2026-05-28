## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-05-28 - [Single-Pass Iteration in Render Functions]
**Learning:** In vanilla JS apps, repeated chained array methods (like `.filter()`, `.find()`, `.map()`) on the same large dataset inside a render loop generate excessive temporary arrays, triggering frequent garbage collection and unnecessary CPU overhead.
**Action:** Replace multiple subsequent filter/find array iterations with a single consolidated `for...of` pass that extracts all required groups simultaneously. Only apply this optimization safely to read-only views (like render loops) where the original object data is not mutated midway through the function.

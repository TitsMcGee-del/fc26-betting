## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-05-07 - Optimize Bracket Rendering
**Learning:** Found an 8-pass array iteration (8 x `Object.values(matches).filter()/find()`) inside `renderBracketView` for tournament stages, which caused high CPU and GC overhead in the `matches` Firebase listener path.
**Action:** Replace multiple separate array passes with a single loop (like `for...in`) when partitioning large datasets into buckets, to avoid O(K*N) complexity and redundant memory allocations.

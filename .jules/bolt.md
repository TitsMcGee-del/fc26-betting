## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [O(n^2) Array Scans in Nested Loops]
**Learning:** In data generation functions like `generateGroupMatches`, repeated linear array scans (like `Object.values(globalMatches).some(...)`) inside nested loops create O(n^2) performance bottlenecks.
**Action:** Replace repeated linear array scans inside nested loops with an O(1) `Set` lookup by precomputing the set of existing identifiers outside the loop.

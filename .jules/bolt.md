## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [O(1) Array Lookups in Loops Optimization]
**Learning:** Checking for duplicates using `Array.prototype.some` or `Array.prototype.find` on an array of objects inside a nested loop results in an O(N^2) or O(N^3) operation. This leads to massive performance bottlenecks when large numbers of objects exist.
**Action:** When determining if an object exists within a collection inside loops, pre-calculate a `Set` of unique identifiers outside the loops. Checking existence via `Set.has()` reduces the lookup complexity to O(1), turning an O(N^2) operation into O(N).

## 2024-11-20 - [O(n^2) Loop Optimization in Data Generation]
**Learning:** Nested loops checking for existence via `Array.some()` on potentially large datasets (like `globalMatches`) cause massive CPU overhead and O(n^2) bottlenecks when run in `generateGroupMatches`.
**Action:** When performing duplicate checks inside generation loops, pre-compute a `Set` representing existing state *outside* the loop to reduce lookups from O(n) to O(1), transforming the overall complexity from O(T^2 * M) to O(T^2 + M).

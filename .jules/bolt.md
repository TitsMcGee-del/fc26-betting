## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Redundant Renders & O(N^2) Loop Optimization]
**Learning:** Found two specific performance issues in the single-page application structure.
1. Redundant DOM updates: The matches listener was re-rendering the Teams table on every match update, which causes layout thrashing and input field focus loss because the matches payload isn't what powers the Teams table view.
2. Inefficient O(N^2) loops: In `generateGroupMatches`, checking for existing matches inside a double loop of teams caused an O(M^2 * N) time complexity operation, since checking existence required scanning all matches `O(N)`.
**Action:**
1. Always map data listeners strictly to components that depend on that data.
2. Pre-calculate lookup data structures (like a `Set` of match identifiers) outside of nested loops to reduce inner lookups to O(1).

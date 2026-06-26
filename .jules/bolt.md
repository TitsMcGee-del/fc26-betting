## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Single-Pass Iteration for Bracket Render]
**Learning:** When optimizing multiple array iterations (e.g., `.filter()`) by grouping data into a single pass at the beginning of a function, ensure the original logic does not mutate state between those reads. Apply such grouping optimizations only to read-only views like `renderBracketView`.
**Action:** Replace multiple `Object.values(collection).filter()` chains with a single `for...of` loop when dealing with high-frequency rendering of read-only UI components to reduce GC overhead.

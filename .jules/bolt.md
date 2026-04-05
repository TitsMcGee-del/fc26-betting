## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Avoid Chained Array Methods in Render Loops]
**Learning:** In this vanilla JS codebase, using chained array methods like `.filter().map().reduce()` inside functions that are called frequently within rendering loops (e.g., `calcStrength` called within `renderAdminTeamsTable`) creates significant intermediate array allocations. This causes noticeable garbage collection overhead and slows down rendering.
**Action:** Replace chained array methods with a single optimized `for` loop to track state directly without intermediate allocations for critical calculation functions.

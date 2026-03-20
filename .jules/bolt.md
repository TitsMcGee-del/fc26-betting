## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-20 - [DOM Render Optimization in Listeners]
**Learning:** Firebase listeners often trigger redundant DOM updates (`innerHTML`) if not scoped properly. Fallbacks for race conditions (like ensuring a table renders) cause severe layout thrashing on every data change.
**Action:** When removing redundant DOM renders from Firebase listeners, check if the container `element?.children.length === 0` to verify emptiness without forcing a synchronous layout/reflow penalty.

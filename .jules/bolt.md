## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Redundant Render Fallbacks]
**Learning:** Using secondary Firebase listeners to invoke unrelated render functions as an initialization race-condition fallback (e.g., rendering teams inside a matches listener) causes massive redundant DOM updates and reflows on every subsequent data change.
**Action:** Such fallbacks must always be gated by checking if the target DOM container is empty (`element?.children.length === 0`). Never rely on truthiness alone to prevent re-renders of populated containers.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-30 - [Redundant Render In Fallbacks]
**Learning:** In Firebase `on('value')` listeners, using unrelated render functions as initialization fallbacks (e.g. calling `renderAdminTeamsTable` inside the `matches` listener just to ensure it's visible) without checking if the target container is already populated causes repeated O(N) DOM re-renders on every data update.
**Action:** When a render function must act as a fallback for race conditions, conditionally render only if the target container is empty. Use `element?.children.length === 0` to check emptiness without forcing synchronous layout penalties.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-04-01 - [Redundant UI Renders in Firebase Listeners]
**Learning:** In vanilla JS apps, using cross-dependent Firebase listeners (e.g., rendering teams inside a match listener to handle initialization race conditions) causes massive redundant re-renders every time the secondary data updates, severely impacting performance.
**Action:** Always check if a container is already populated (using `element?.children.length === 0` instead of `!element.innerHTML` to avoid synchronous layout penalties) before executing fallback render functions inside unrelated event listeners.

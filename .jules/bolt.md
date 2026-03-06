## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Unnecessary Cross-Data Component Renders]
**Learning:** In Firebase `on('value')` listeners, calling independent UI render functions (like `renderAdminTeamsTable` inside a `matches` listener) unnecessarily rebuilds DOM elements every time the listened data updates, causing O(N) operations. If fallbacks for initialization are needed, they should be gated conditionally using O(1) checks (e.g., `container.children.length === 0`).
**Action:** Remove or conditionally wrap rendering calls that don't depend on the specific listener's data. If initialization depends on race conditions, check if the component is already rendered before updating.

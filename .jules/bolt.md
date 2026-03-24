## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2026-03-24 - [Avoid Redundant Table Renders in React-less SPAs]
**Learning:** Redundant updates to heavy DOM elements (like `innerHTML` table rendering) inside high-frequency listeners (like Firebase `value` events) can cause significant UI blocking. In `initListeners`, `renderAdminTeamsTable` was unnecessarily triggering on every match update.
**Action:** When a fallback render is required to resolve a race condition during initialization, conditionally check the target container's emptiness using `element?.children.length === 0` to avoid redundant reflow penalties on subsequent updates.

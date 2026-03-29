## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Redundant Table Renders on Unrelated Listeners]
**Learning:** In Firebase `on('value')` listeners, components that don't depend on the updated data are sometimes rendered as safety fallbacks for race conditions (e.g. `renderAdminTeamsTable` rendering on `matches` updates). These cause forced reflows and high CPU usage when unrelated data changes rapidly.
**Action:** When preserving these fallbacks, add a fast check to see if the element is already populated (e.g., `element?.children.length === 0`) to prevent redundant DOM destruction and creation while maintaining the safety net.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-25 - [Prevent Redundant Renders in Firebase Listeners]
**Learning:** Adding fallback render calls inside secondary Firebase data listeners (e.g., calling `renderTeams` inside `on('matches')`) can cause massive redundant layout recalculations (O(M*T) renders where M is match updates). Using `element.innerHTML` or blind function calls forces browser reflows even if the data hasn't structurally changed.
**Action:** When using fallback renders for race conditions in listeners, strictly conditionally render only when the target DOM container is empty (e.g., `element?.children.length === 0`).

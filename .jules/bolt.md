## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-18 - Redundant Table Rendering on Firebase Value Events
**Learning:** In vanilla JS Firebase apps, placing expensive DOM updates (like `renderAdminTeamsTable`) directly inside `db.ref('matches').on('value')` causes unnecessary O(N) DOM re-renders every time any match data changes, even if the teams list hasn't changed.
**Action:** Always verify if a DOM element actually needs re-rendering based on the specific data event. If a render function is placed inside a different data source's listener as a fallback initialization, conditionally execute it only if the target container is empty (`element?.children.length === 0`).

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2026-04-30 - [Firebase Listener Render Optimization]
**Learning:** Attaching complex UI rebuilds (like `renderAdminTeamsTable`) directly to high-frequency Firebase data streams (like `matches`) as a brute-force fallback for initialization race conditions causes severe DOM thrashing. Every match update redundantly rerenders the entire table.
**Action:** When using a secondary stream to trigger a render as a fallback, conditionally check if the target DOM element is actually empty (`children.length === 0`) before executing the render function to prevent redundant layout/reflow cycles.

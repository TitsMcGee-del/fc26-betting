## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Redundant DOM Updates as Fallbacks]
**Learning:** Using full UI render functions (like `renderAdminTeamsTable`) inside unrelated data listeners (like `matches`) as a "fallback" for initialization race conditions causes massive, unnecessary layout reflows whenever the unrelated data updates.
**Action:** When a fallback render is necessary, wrap it in a structural emptiness check (e.g., `element?.children.length === 0`). Avoid `!element.innerHTML.trim()` as it forces a synchronous layout calculation penalty.
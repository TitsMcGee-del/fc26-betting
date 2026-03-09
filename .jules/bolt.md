## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-09 - [Redundant DOM Renders in Listeners]
**Learning:** Redundant DOM renders (via `innerHTML`) in Firebase listeners serving as initialization fallbacks cause O(N) layout thrashing. In this case, `renderAdminTeamsTable` was unconditionally called on every `matches` update.
**Action:** Use an empty container check (e.g., `!element.innerHTML.trim()`) before running heavy fallback renders to preserve initialization safety without thrashing on subsequent updates.

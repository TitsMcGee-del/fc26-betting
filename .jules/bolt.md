## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Redundant UI Fallback Optimization]
**Learning:** In vanilla JS Firebase apps, placing generic UI renders (like `renderAdminTeamsTable`) inside frequent event listeners (like `matches.on('value')`) as an initialization fallback creates massive layout thrashing and redundant O(N) operations every time any unrelated data in that collection updates.
**Action:** When using fallback renders for race conditions in event listeners, always wrap the render call in an emptiness check (e.g., `element?.children.length === 0`) to prevent forcing a synchronous layout/reflow penalty after initialization.

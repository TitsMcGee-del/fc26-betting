## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [DOM Render Check Optimization]
**Learning:** When removing redundant DOM renders (e.g., from Firebase listeners) serving as initialization fallbacks, checking element emptiness using `!element.innerHTML.trim()` forces a synchronous layout/reflow penalty.
**Action:** Use `element?.children.length === 0` instead to check for emptiness without triggering a reflow penalty.

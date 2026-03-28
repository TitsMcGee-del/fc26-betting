## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-28 - [Redundant Render Optimization]
**Learning:** In vanilla JS apps, UI render functions bound to Firebase generic `on('value')` listeners frequently trigger layout thrashing if the listener payload (e.g. `matches`) doesn't actually affect the rendered component (e.g. `teams table`).
**Action:** When a UI component is used as a race-condition fallback in a listener, replace `!element.innerHTML.trim()` with `element?.children.length === 0` to check emptiness without forcing a synchronous reflow penalty.

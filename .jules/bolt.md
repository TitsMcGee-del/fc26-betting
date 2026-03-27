## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-27 - [Avoid Redundant DOM Updates in Event Listeners]
**Learning:** In a vanilla JS app, event listeners (like Firebase `on('value')`) often trigger multiple fallback render functions to resolve initial race conditions (e.g., ensuring a team table renders when match data arrives). However, this causes severe layout thrashing on every subsequent irrelevant update if not properly gated. Checking `.children.length === 0` is an efficient O(1) synchronous layout-friendly check to prevent these redundant re-renders compared to `!element.innerHTML.trim()`.
**Action:** When using fallback render calls in event listeners, always gate them behind an emptiness check (e.g., `element?.children.length === 0`) to prevent expensive redundant DOM rebuilds during normal operation.

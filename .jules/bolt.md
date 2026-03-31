## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-03-31 - [Firebase Listener Redundant DOM Render Optimization]
**Learning:** In vanilla JS apps using Firebase `on('value')` listeners, calling DOM render functions for unrelated UI components from inside high-frequency listeners (e.g., as a race-condition fallback) causes severe layout thrashing.
**Action:** When using fallbacks to initialize UI components from secondary listeners, ensure they only trigger if the target container is empty. Use `element?.children.length === 0` to check for emptiness instead of `!element.innerHTML.trim()` to avoid forcing a synchronous layout/reflow penalty.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Prevent Redundant Fallback Renders in Listeners]
**Learning:** Using unrelated Firebase listeners (e.g., `matches` listener) as fallbacks to trigger un-guarded DOM renders (e.g., recreating the teams table) causes severe layout thrashing on high-frequency updates. Checking `innerHTML.trim()` to verify if a container is empty triggers a synchronous layout/reflow penalty.
**Action:** When using fallback renders for initialization race conditions, conditionally render only if the target container is empty by checking `element?.children.length === 0`. This efficiently prevents redundant O(N) DOM recreations and reflow penalties.

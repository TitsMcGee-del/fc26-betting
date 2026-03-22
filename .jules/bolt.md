## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Avoid Redundant Initialization Renders]
**Learning:** In Firebase apps using multi-listener synchronization (e.g., `matches` and `teams`), injecting an unconditional layout render fallback to handle listener race conditions forces expensive DOM redraws on every subsequent data change. Checking empty `innerHTML` to skip it introduces layout thrashing penalties.
**Action:** Conditionally bypass initialization fallbacks using `element?.children.length === 0` to check emptiness. This avoids forcing the browser to compute synchronous layouts while effectively skipping redundant renders.

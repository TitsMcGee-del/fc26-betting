## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Pre-calculating Derived Object Properties in Firebase Listeners]
**Learning:** Calling O(N) calculation functions like `calcStrength()` inside repeated rendering loops or data transformations causes noticeable CPU overhead when dealing with numerous Firebase Realtime Database updates.
**Action:** Move expensive calculations into the central Firebase `on('value')` listener block. Pre-calculate values immediately after fetching raw data and attach them as properties (e.g., `t.strength = calcStrength(t.history)`) to global objects so render functions can simply reference O(1) cached properties.

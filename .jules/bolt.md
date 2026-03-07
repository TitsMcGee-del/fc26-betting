## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Redundant Initializer Renders in Firebase Listeners]
**Learning:** In the Firebase `initListeners` setup, adding unconditional UI render calls (like `renderAdminTeamsTable(globalTeams)`) within *unrelated* listeners (like `matches`) as a fallback for initialization race-conditions causes severe layout thrashing. Every high-frequency update to that unrelated data source triggers an O(N) re-render of components that haven't actually changed.
**Action:** When an unrelated listener must contain a fallback render call to handle initial load race conditions, always conditionally guard it by checking if the target DOM container is currently empty (e.g. `!element.innerHTML.trim()`).

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Pre-calculating Derived State in Firebase Listeners]
**Learning:** Calculating derived statistics (like O(N) team strength from history arrays) inside tight render loops causes redundant CPU overhead every time a Firebase event fires or a UI component updates.
**Action:** Pre-calculate derived statistics immediately inside the Firebase `on('value')` listener upon data retrieval, attach them to the data objects, and use these cached values in downstream render functions.

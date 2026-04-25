## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-18 - Firebase Promise.all with updates object
**Learning:** When refactoring Firebase N+1 queries from sequential `await once()` loops to parallel `Promise.all` fetches, you must ensure you check the `updates` object for uncommitted local changes before applying the fetched remote value, especially when a single user might have multiple winning bets in the same processing batch.
**Action:** When implementing concurrent fetching for batch updates, strictly check `if (updates[key] !== undefined)` and use the locally accumulated value if present, instead of exclusively relying on the newly fetched network state.

## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Resolve N+1 Firebase Reads in Parlay Settlement]
**Learning:** Sequential `await` calls inside a synchronous loop processing collections (like `users` or `parlays`) create an N+1 query problem, causing severe execution delays due to unbatched network roundtrips.
**Action:** Use a Two-Pass Strategy: perform a synchronous first pass to calculate logical outcomes and collect target query IDs into a `Set`, then perform a concurrent fetch via `Promise.all` on those IDs, and finally a second pass to assign updates.

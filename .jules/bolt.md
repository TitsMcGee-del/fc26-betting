## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2026-06-11 - [Avoid N+1 Firebase Queries in Loops]
**Learning:** Iterating over object collections in Firebase and conditionally executing synchronous `.once()` lookups inside the loop (e.g., retrieving credits for a payout) causes critical N+1 latency bottlenecks, blocking subsequent iterations and multiplying network calls unnecessarily.
**Action:** Always decouple collection iteration logic from I/O fetching. Filter the target elements first, use `Promise.all()` to execute remote database fetches concurrently, and merge the resolved data back into an update payload sequentially.

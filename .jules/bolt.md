## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-16 - [N+1 Optimization in Firebase loops]
**Learning:** In Firebase, repeatedly performing `once('value')` inside a `for` loop on dynamically discovered entities causes a massive N+1 query problem, especially since network latency is added synchronously to each query.
**Action:** Optimize N+1 scenarios by first filtering the collection for entities that actually require a read (e.g., winners vs losers). Then use `Promise.all()` to fetch necessary data concurrently, reducing total reads from O(N) to O(W) and allowing parallel network execution.

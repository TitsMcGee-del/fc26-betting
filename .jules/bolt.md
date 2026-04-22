## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-25 - [Firebase N+1 Read Optimization]
**Learning:** Sequential `await` calls inside loops when fetching related database records (like user balances) create severe N+1 latency bottlenecks.
**Action:** When calculating conditional updates, always use a two-pass strategy: a first pass to determine which records are needed using a `Set`, followed by a concurrent `Promise.all` fetch, and a second pass to apply logic and build the batch update object.

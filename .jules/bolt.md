## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-03 - [Database N+1 Loop Optimizations]
**Learning:** Sequential `await` calls in Firebase iteration loops (especially for fetching dependent data like user credits in settlement scripts) create N+1 query bottlenecks that scale linearly with the number of users.
**Action:** When updating dependent data in a loop, first filter for only the items that require the lookup (e.g. winners vs losers), then use `Promise.all` to fetch the necessary dependent states concurrently before constructing the final atomic `updates` object.

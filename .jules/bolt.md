## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - N+1 Firebase Optimization Pattern
**Learning:** Sequential database reads (`await db.ref(path).once('value')`) inside loops are a severe bottleneck in this codebase, particularly when settling markets or iterating over user data. Fetching data for all iterations regardless of conditional usage wastes massive I/O.
**Action:** When refactoring Firebase loops, first filter the dataset for entries that actually require data fetching, extract their unique identifiers, and use `Promise.all` to fetch the data concurrently before processing the updates.

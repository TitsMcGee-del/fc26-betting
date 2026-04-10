## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [N+1 Firebase Query Optimization in Nested Loops]
**Learning:** Found a severe N+1 sequential read pattern inside a nested loop iterating over users and their active parlays (`await db.ref('users/${user}/credits').once('value')`). Awaiting Firebase reads sequentially inside inner loops creates massive latency blockages as the userbase scales.
**Action:** Always extract database reads out of iterative processing loops. Use a "two-pass" strategy: 1) calculate outcomes and accumulate required identifiers (e.g., unique user IDs via `Set`), 2) fetch required data concurrently using `Promise.all()`, and 3) apply updates synchronously without further network delays.

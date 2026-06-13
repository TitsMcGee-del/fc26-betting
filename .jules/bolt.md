## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [N+1 Query Bottlenecks in Firebase Interactions]
**Learning:** Sequential database reads inside a loop (`await db.ref(...).once('value')`) cause significant N+1 query bottlenecks in serverless functions like Firebase Realtime Database.
**Action:** When gathering related data for a collection of objects (e.g., fetching user credits before calculating payouts for bets), extract all necessary identifiers and pre-fetch the required data concurrently using `Promise.all` before iterating over the data to perform updates.

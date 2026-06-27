## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-25 - [N+1 Query Optimization in Firebase Payout Logic]
**Learning:** In Firebase Realtime Database without batch reads, iterating over users to calculate payouts inside functions like `confirmSetScore`, `finalizeMatchResult`, `checkParlays`, and `settleOutrightMarket` introduces severe N+1 database read issues when retrieving user credits. By resolving dependencies asynchronously within a loop, performance degrades linearly with the number of betters.
**Action:** Always decouple user identification from data retrieval. Perform a single pass to collect unique user IDs, execute a concurrent `Promise.all` fetch for their credits, and then perform a synchronous second pass to calculate and compile updates. This minimizes network round trips and keeps state mutations clean.

## 2024-07-15 - [O(n²) Complexity in Match Generation]
**Learning:** In the `generateGroupMatches` function, checking for existing matches using `Object.values(globalMatches).some(...)` inside a nested loop over teams results in an O(n²) or O(n³) time complexity, leading to severe performance bottlenecks (10s vs 117ms) as the number of matches and teams grows.
**Action:** Replace repeated linear array scans with an O(1) Set lookup by precomputing a Set of existing match identifiers (e.g., `homeId-awayId`) before the loop.

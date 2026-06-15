## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-05-24 - [Outright Market Payout N+1 Optimization]
**Learning:** When resolving batch operations in Firebase (like payouts for a market), iterating sequentially over an entire collection (`allBets`) and reading state for every item (`db.ref.once`) creates a severe N+1 bottleneck, especially when the majority of items (losing bets) don't actually require the state read to process their updates.
**Action:** Use a two-pass strategy: first, group items into actionable categories (e.g., winners vs. losers). Second, perform concurrent data fetching (`Promise.all`) *only* for the subset that requires external state (e.g., fetching credits for winners).

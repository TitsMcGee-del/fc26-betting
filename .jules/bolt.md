## 2024-05-15 - Concurrent Payouts and the Undefined Trap
**Learning:** When flattening nested N+1 loops (like evaluating parlays) into a two-pass concurrent fetch pattern, `updates` dictionaries become heavily loaded with compound assignments (e.g., a user winning two parlays simultaneously). Relying on truthiness (`if (updates[key])`) instead of explicit undefined checks (`if (updates[key] !== undefined)`) fails silently for users with a 0 credit balance or when chaining multiple updates starting from 0.
**Action:** Always strictly check `if (updates[key] !== undefined)` when accumulating sequential numerical values into an uncommitted updates object to handle 0 balances correctly.

## 2024-05-15 - Node.js Mocking Randomness
**Learning:** When verifying sequential database updates locally in Node.js, static mocks for `push().key` (e.g., `() => ({ key: 'mock_key' })`) cause multiple loop iterations (like generating multiple notifications for one user) to overwrite each other in the output, creating false "mismatch" diffs against expected baseline behaviors.
**Action:** When mocking Firebase `push().key` for functional verification, always return a unique string per invocation (e.g., `'mock_' + Math.random().toString(36).substr(2, 5)`).

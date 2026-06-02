## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Bracket View Render Optimization]
**Learning:** Found multiple chained array iteration methods (`.filter()`, `.find()`) used within a high-frequency render loop (`renderBracketView`), leading to unnecessary O(N) passes and garbage collection overhead.
**Action:** Replaced multiple chained iterations with a single `for...of` loop to categorize elements in a single pass, significantly reducing processing time. When replacing `.find()`, remember to include a `&& !targetObj` check to prevent subsequent matches from overwriting the first match.

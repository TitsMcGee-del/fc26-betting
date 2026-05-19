## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - Grouping Multiple Filter Passes in Bracket Rendering
**Learning:** The bracket rendering logic (`renderBracketView`) previously executed 8 separate O(N) passes over the `matches` collection using `.filter()` and `.find()` every time the bracket was drawn. Because this function is called frequently (e.g., when Firebase state updates), these redundant iterations create unnecessary CPU overhead.
**Action:** When extracting sub-collections or specific elements from a primary dataset in high-frequency rendering functions, consolidate multiple array passes into a single `for...of` loop to categorize elements in O(N) time. Ensure existence checks are added when replicating `.find()` behavior to prevent overwriting the first match.

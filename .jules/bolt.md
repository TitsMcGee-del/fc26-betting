## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-25 - [Single-Pass Iteration for Bracket Rendering]
**Learning:** Performing multiple `Object.values(matches).filter()` or `.find()` passes inside `renderBracketView` resulted in O(8*N) time complexity, unnecessarily reiterating the exact same data to categorize matches by stage.
**Action:** Use a single `for...of` loop with a `switch` statement over the data to group matches into arrays (O(N) complexity) before proceeding with the rendering logic, which greatly improves speed as the match count scales without altering visual output.

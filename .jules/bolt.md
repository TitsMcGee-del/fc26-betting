## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-06-05 - [Firebase Listener Render Optimization]
**Learning:** Attaching heavy UI render functions (like table rebuilds via `innerHTML`) directly to frequently updating Firebase listeners (like `matches.on('value')`) causes severe input state loss and layout thrashing if those renders aren't strictly necessary for that specific listener's data.
**Action:** When using render functions as initialization fallbacks inside unrelated listeners, strictly gate them by checking if the target DOM container is empty (e.g., `tbody?.children.length === 0`) to prevent redundant renders on subsequent updates.

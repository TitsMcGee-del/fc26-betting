## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.

## 2024-05-24 - [Derived Data Calculation]
**Learning:** Calculating derived statistics (like strength from history) inside render loops (O(N) or O(N^2)) is wasteful.
**Action:** Move calculation to the data listener callback (O(1) relative to renders) and attach the result to the data object. This memoizes the value for all subsequent renders.

## 2024-05-24 - [Redundant Render Loops]
**Learning:** Render functions for static tables (like Team Admin) were being called inside high-frequency listeners (like Match Updates) unnecessarily.
**Action:** Audit listeners and remove render calls for components that do not depend on the changing data.

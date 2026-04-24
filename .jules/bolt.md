## 2024-05-24 - [Input Event Optimization]
**Learning:** In vanilla JS apps without a virtual DOM, re-rendering entire lists (via `innerHTML`) on high-frequency events like `input` causes significant layout thrashing.
**Action:** Always decouple calculation logic from rendering logic. Ensure `oninput` handlers only update specific text nodes, not rebuild parent containers.
## 2024-04-24 - V8 Hidden Classes & Array Chains
**Learning:** In V8/Node.js, chaining `.filter().map().reduce()` on dynamically sized or sparsely populated arrays (like the team history arrays containing mixed strings, numbers, and dashes) causes significant deoptimizations and memory thrashing due to the creation of intermediate arrays and polymorphic hidden classes.
**Action:** Always replace chained higher-order array methods with a single, consolidated `for` loop when processing mixed-type arrays in frequently called calculation functions (like `calcStrength`) to maintain monomorphism and avoid intermediate array allocations.

## 2024-05-24 - Array method chaining inside Firebase event handlers
**Learning:** Chaining array methods like `.filter()` multiple times over the same large dataset (e.g., `Object.values(matches)`) inside Firebase listeners or high-frequency render functions creates significant CPU and garbage collection overhead, particularly as tournament state grows.
**Action:** When categorizing a dataset into multiple buckets, replace chained `.filter()` calls with a single `for...of` loop pass.

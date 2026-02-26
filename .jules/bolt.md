## 2024-05-22 - eliminating N+1 Firebase fetches
**Learning:** Firebase `on()` listeners that contain nested `once()` fetches to related data paths create a massive N+1 (or M*N) fetch problem. Every update to the parent path triggers a full download of the child path, and vice versa if cross-linked.
**Action:** Always cache Firebase data in local state variables within the listener scope and use those variables for rendering, rather than re-fetching data inside the callback.

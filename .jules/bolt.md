## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2025-02-28 - [Dynamic Block Imports]
**Learning:** Client-side block registry components (like RenderBlocks.tsx) that statically import all blocks send the entire CMS block library bundle to the client on every page, impacting load performance.
**Action:** Code-split by lazy-loading CMS block components using next/dynamic to reduce initial JS payload.

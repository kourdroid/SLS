## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-19 - [Lazy-load Payload Client-Side CMS Block Registry Components]
**Learning:** Sending the entire block library to the client on every page increases bundle sizes unnecessarily. Client-side block registry components (e.g., `RenderBlocks.tsx` marked with `'use client'`) should not eagerly import all possible block components.
**Action:** Code-split by lazy-loading CMS block components using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`) to ensure only the components used on the page are downloaded by the client.

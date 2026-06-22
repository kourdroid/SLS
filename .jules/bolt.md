## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2026-06-22 - [Code Splitting Client-Side Block Registries]
**Learning:** Client-side block registries (like RenderBlocks.tsx marked with 'use client') that synchronously import all CMS block components cause the entire block library to be bundled and sent to the client on every page load, increasing bundle size significantly.
**Action:** Always code-split client-side block registry components by lazy-loading CMS block components using next/dynamic (e.g., dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))).

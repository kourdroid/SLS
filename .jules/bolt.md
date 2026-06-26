## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-19 - [Code-Split Client-Side Block Registries]
**Learning:** In Next.js App Router, large CMS block registries (e.g., `RenderBlocks.tsx`) marked with `'use client'` will send all imported block components to the client in the initial bundle, even for blocks not used on the current page, significantly increasing the bundle size and hurting initial load performance.
**Action:** Always code-split client-side block registry components by lazy-loading their CMS block components using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`).

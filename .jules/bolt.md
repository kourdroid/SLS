## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-19 - [Code Splitting Client-Side Block Registries]
**Learning:** In Next.js App Router, when using a client-side component (marked with `'use client'`) to act as a registry that renders dynamic blocks (like `RenderBlocks.tsx` for a CMS), statically importing all possible block components causes the entire block library to be bundled and sent to the client on every page request, even if only one block is actually rendered.
**Action:** Always code-split client-side block registry components by lazy-loading their CMS block components using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`) to avoid sending unnecessary JavaScript to the client.

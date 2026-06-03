## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-06-03 - [Code Split Client-Side Block Registries]
**Learning:** When a block registry component (like `RenderBlocks.tsx`) is marked with `'use client'`, statically importing all block components forces the entire block library into the initial client bundle, regardless of which blocks are actually rendered on the page. This significantly degrades initial load performance as the application grows.
**Action:** Always use `next/dynamic` to code-split block components in client-side registries (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`). This ensures block JavaScript is only downloaded when the block is actually rendered on the page.

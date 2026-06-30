## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2025-01-26 - [Code-Split Client-Side Block Registries]
**Learning:** Client-side block registry components (like `RenderBlocks` marked with 'use client') eagerly import all CMS block components by default, forcing the client to download the entire block library on every page.
**Action:** Always code-split by lazy-loading CMS block components using `next/dynamic` in client-side registries to significantly reduce initial bundle sizes.

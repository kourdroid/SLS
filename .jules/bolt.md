## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-24 - [Dynamic Imports for Client-Side Block Registries]
**Learning:** Client-side block registry components (e.g., `RenderBlocks.tsx` marked with `'use client'`) that statically import all available block components cause the entire block library to be included in the initial bundle on every page, regardless of which blocks are actually rendered.
**Action:** Always code-split client-side registry components using `next/dynamic` to lazy-load blocks only when they are rendered.

## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2025-05-29 - [Code Split CMS Block Registries in Client Components]
**Learning:** CMS applications that use a central `RenderBlocks` component marked with `'use client'` often statically import the entire block library. Because the registry is a Client Component, this anti-pattern forces the browser to download the JavaScript for *every* block component on *every* page load, regardless of whether the blocks are actually used on the current page, severely bloating the bundle size.
**Action:** Always use `next/dynamic` to lazy-load block components within the registry map (e.g., `dynamic(() => import('./Block').then(m => m.Block))`). This enforces code splitting, ensuring only the scripts for the blocks present in the page's layout array are sent to the client.

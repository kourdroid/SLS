## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-03-24 - Code Splitting Block Components
**Learning:** Client-side block registries like RenderBlocks.tsx can inadvertently include the entire CMS block library in the initial bundle. Since 'use client' directives force the module and all statically imported children into the client bundle, the browser downloads blocks that aren't even used on the current page. This severely inflates the Time To Interactive (TTI) and total JS payload.
**Action:** Always use `next/dynamic` to lazy-load block components within a client-side component mapping dictionary. This ensures Next.js splits the blocks into separate chunks and only loads them when they are actually rendered on the page.

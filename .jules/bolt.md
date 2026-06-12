## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-19 - [Lazy-load CMS Blocks with next/dynamic]
**Learning:** Statically importing all CMS block components into a single `RenderBlocks` registry file forces Next.js to bundle and send the entire component library to the client on every page request, even if only a few blocks are used.
**Action:** Always code-split client-side block registry components by lazy-loading individual CMS block components using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`). This reduces the initial JavaScript payload size and improves time-to-interactive.

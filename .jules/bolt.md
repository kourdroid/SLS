## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-20 - [Code Split CMS Blocks with next/dynamic]
**Learning:** Client-side block registry components like `RenderBlocks.tsx` import all possible blocks in the project, which severely impacts the initial JavaScript bundle size. If statically imported, users download the entire block library on every page load, regardless of which blocks are actually rendered.
**Action:** Use `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`) to lazily load CMS blocks in the registry, ensuring that only the Javascript required for the blocks present on the current page is sent to the client.

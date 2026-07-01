## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-07-01 - [Code Split Payload Blocks with next/dynamic]
**Learning:** Eagerly importing all block components in a central registry (like `RenderBlocks.tsx`) sends the entire block library to the client on every page load, causing massive JavaScript bundles.
**Action:** Always use `next/dynamic` to lazy-load Payload block components in the client registry (e.g., `dynamic(() => import('./Block').then(m => m.Block))`) to ensure only the blocks actually rendered on the current page are downloaded.

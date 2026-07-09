## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2024-05-15 - [Dynamic Imports for CMS Blocks]
**Learning:** In a CMS block architecture, statically importing all possible blocks in a central registry file inflates the main bundle size significantly. Using Next.js `next/dynamic` allows chunking and lazy-loading only the blocks required for a specific page render.
**Action:** Always use `next/dynamic` for client-side component registries that map CMS data to multiple possible React components.

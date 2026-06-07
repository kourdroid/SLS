## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2025-02-28 - [Lazy Loading CMS Blocks in Next.js]
**Learning:** Sending a massive registry of CMS blocks to the client (`RenderBlocks.tsx`) unnecessarily inflates the initial Javascript bundle size, downloading components even for blocks not present on the current page.
**Action:** Use `next/dynamic` to code-split client-side block registry components so blocks are only loaded when they are actually rendered.

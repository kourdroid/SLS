## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-06-19 - [Code-split CMS Blocks in RenderBlocks]
**Learning:** The client-side block registry component `RenderBlocks.tsx` was statically importing all CMS block components, causing the entire block library to be bundled and sent to the client on every page.
**Action:** Use `next/dynamic` to dynamically import CMS block components in client-side block registry components to enable code splitting and reduce initial client-side JavaScript bundle size.

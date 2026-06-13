## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-20 - [Code Split CMS Block Components in Client Boundaries]
**Learning:** Statically importing CMS block components into a `'use client'` block registry (like `RenderBlocks.tsx`) causes the entire block library to be included in the initial JavaScript payload, even for pages that only use a few blocks.
**Action:** Always code-split CMS block components in client-side block registries using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`) to ensure only the blocks actually rendered on the page are sent to the client.

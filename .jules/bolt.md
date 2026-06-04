## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-06-04 - [Code-splitting CMS Block Components in Next.js]
**Learning:** In a CMS block renderer pattern (like Payload's RenderBlocks.tsx), importing all possible block components statically forces the Next.js app to bundle and send the code for *every* block to the client on every page request, even if a page only uses one block.
**Action:** Always code-split CMS block components in client-side block registry components (e.g., `RenderBlocks.tsx` marked with `'use client'`) using `next/dynamic` (e.g., `dynamic(() => import('./BlockComponent').then(m => m.BlockComponent))`) to lazily load them and drastically reduce the initial JavaScript payload.

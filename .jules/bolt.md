## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-31 - [Code-Split Client-Side CMS Block Components]
**Learning:** In Next.js with Payload CMS, a centralized block rendering component marked with `'use client'` will statically import all block components into the initial JavaScript bundle if standard `import` syntax is used. This sends unnecessary code to the client for blocks that aren't even rendered on the current page.
**Action:** Always use `next/dynamic` (`dynamic(() => import('...').then(m => m.Component))`) to code-split individual block components in a client-side block registry. This ensures only the JavaScript for the blocks actively rendered on a page is requested by the client, significantly improving Time to Interactive (TTI) and initial page load performance.

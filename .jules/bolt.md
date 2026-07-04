## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2026-07-04 - Code-Split CMS Block Components
**Learning:** The entire block library is sent to the client on every page because `RenderBlocks.tsx` is marked with `'use client'` and synchronously imports all block components. This significantly impacts TTI and initial JS bundle size on dynamic pages.
**Action:** Use `next/dynamic` to lazy-load the block components inside `RenderBlocks.tsx` so that the client only downloads the JavaScript for blocks that are actually rendered in the page data.

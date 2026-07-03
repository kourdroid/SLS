## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2026-07-03 - [Dynamic Imports for Client-Side Block Registry]
**Learning:** Next.js 'use client' block registries (like RenderBlocks.tsx) that synchronously import all possible CMS block components will force the entire component library into every page's client bundle.
**Action:** Always use next/dynamic to code-split client-side block registry components so only the blocks actually rendered on the page are downloaded.

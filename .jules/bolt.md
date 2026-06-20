## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-06-20 - [Code-split CMS Block Components in RenderBlocks]
**Learning:** Client-side block registry components (e.g., `RenderBlocks.tsx` marked with `'use client'`) that statically import all CMS block components will send the entire block library to the client on every page, regardless of which blocks are actually rendered, leading to large initial bundle sizes and slower page loads.
**Action:** Always use `next/dynamic` to lazy-load CMS block components in client-side block registries (e.g., `const HeroBlock = dynamic(() => import('./HeroBlock').then(m => m.HeroBlock))`) to ensure code-splitting and only send the required code for blocks present on the current page to the client.

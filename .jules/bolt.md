## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-06-02 - [Implement Code Splitting for CMS Blocks]
**Learning:** Client-side block registry components (e.g., `RenderBlocks.tsx`) that are marked with `'use client'` should code-split by lazy-loading their CMS block components using `next/dynamic`. Otherwise, all blocks are sent to the client on every page request, increasing the initial bundle size unnecessarily.
**Action:** Use `next/dynamic` for all components dynamically referenced inside an object map to avoid sending unused JavaScript.

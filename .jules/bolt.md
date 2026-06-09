## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-06-09 - [Lazy Load Next.js Client Component Blocks]
**Learning:** Next.js client components (like RenderBlocks.tsx marked with 'use client') that import many heavy block components send the entire block library to the client on every page. This significantly bloats the initial JS bundle size.
**Action:** Use next/dynamic to code-split and lazy-load block components in client registries so they are only fetched when rendered.

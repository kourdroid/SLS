## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-06-06 - [Lazy Load Client-Side Component Libraries]
**Learning:** In Next.js, static imports inside client components (`'use client'`) cause all imported components to be bundled together. In dynamic block rendering systems like CMS block registries, this means shipping the entire block library code to the client on every page load, even if only one block is used.
**Action:** Use `next/dynamic` to code-split large client-side registries (e.g., `const Component = dynamic(() => import('./Component').then(m => m.Component))`). This ensures clients only download the code for blocks that actually appear on the page.

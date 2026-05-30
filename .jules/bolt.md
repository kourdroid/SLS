## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-05-30 - [Use dynamic imports for Payload blocks registry components]
**Learning:** Client-side block registry components (like `RenderBlocks.tsx`) shouldn't statically import all their CMS block components, because this bundles the entire block library and sends it to the client on every page request, causing performance issues with large initial bundle payloads.
**Action:** Use `next/dynamic` to lazy-load block components in client-side registries (e.g., `dynamic(() => import('./Component').then(m => m.Component))`) to ensure code-splitting and that blocks are only fetched when used on a given page.

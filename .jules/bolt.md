## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-06-18 - [Code Splitting Component Registries]
**Learning:** Sending a large block registry dictionary to the client in Next.js App Router causes the entire set of available CMS components to be bundled in the initial client load, even if only a few are actually rendered on the specific route. This dramatically inflates the initial JS payload size.
**Action:** Always use Next.js `next/dynamic` lazy loading (`dynamic(() => import('...').then(m => m.Component))`) inside component registry maps (like `RenderBlocks`) to ensure block components are automatically code-split by Webpack and only fetched by the client when actually present in the page's block layout.

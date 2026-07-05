## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-05-20 - [Code Split Client-Side Block Registries]
**Learning:** Client-side block registry components (e.g., RenderBlocks) that statically import all CMS block components will send the entire block library bundle to the client on every page render, even if the page only uses a few blocks.
**Action:** Use next/dynamic to lazy-load CMS block components within the registry to ensure only the necessary block code is fetched by the client.

## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2024-06-21 - [Code-Split CMS Block Components in Client Registries]
**Learning:** Statically importing all block components in a client-side block registry (like `RenderBlocks` marked with `'use client'`) forces the entire block library into the client bundle for every page, bloating JS payload.
**Action:** Use `next/dynamic` to code-split lazy-load block components in client registries so the browser only downloads the JS for blocks actually rendered on the page.
## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2024-05-24 - [Code-split client-side CMS blocks]
**Learning:** Client-side block registry components that statically import all block components cause the entire block library to be sent to the client on every page, leading to unnecessarily large initial bundle sizes.
**Action:** Always code-split client-side block registry components by lazy-loading their CMS block components using next/dynamic to avoid sending the entire block library to the client on every page.

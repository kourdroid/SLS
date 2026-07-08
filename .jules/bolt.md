## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.
## 2024-07-08 - [Lazy-load Client-Side Block Registry]
**Learning:** Client-side block registry components statically importing all block components force the browser to download the JavaScript for every single block, even if only one is used on the page.
**Action:** Use `next/dynamic` to code-split block components in the registry, ensuring the client only downloads the JavaScript for blocks actually rendered.

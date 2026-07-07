## 2024-05-19 - [Cache Payload Database Queries in Next.js Server Components]
**Learning:** Next.js Server Components using `getPayload` for direct database interactions bypass native `fetch` memoization. This causes redundant database queries when global components (like Navbars and Footers) request the same data during a single server-side rendering cycle.
**Action:** Always wrap data fetching functions that use `getPayload` in Next.js Server Components with React's `cache()` function (e.g., `const getData = cache(async () => { ... })`) to deduplicate database queries during a single SSR pass.

## 2026-07-07 - [Code-split client-side block registry]
**Learning:** Loading all possible CMS blocks simultaneously in a centralized registry (e.g., `RenderBlocks.tsx`) unnecessarily inflates the initial JavaScript bundle, even when blocks aren't actively rendered on a page.
**Action:** Use Next.js `dynamic` imports (`next/dynamic`) to selectively lazy-load block components on the client side, significantly reducing the initial payload size.

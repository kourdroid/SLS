## 2025-02-18 - Payload Global Fetch Caching
**Learning:** In Next.js App Router, multiple Server Components fetching the same Payload CMS global (like header/footer settings) will cause redundant database queries. Unlike native `fetch()` calls which Next.js can automatically memoize, direct database interactions via `getPayload` must be manually wrapped in React's `cache()` function to deduplicate queries within a single request cycle.
**Action:** Always wrap global data fetching functions (like `getHeader` or `getFooterData`) in `cache()` when using Server Components in this architecture.

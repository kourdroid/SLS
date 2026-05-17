## 2026-05-17 - React.cache for payload lookups in Next.js Server Components
**Learning:** `getPayload` bypasses native Next.js `fetch` memoization since it uses the database directly rather than going over HTTP. As a result, components fetching globals (like Navbars and Footers) can trigger redundant database queries multiple times per request cycle during SSR.
**Action:** Always wrap data-fetching functions utilizing `getPayload` in React's `cache()` to ensure execution runs only once per request.

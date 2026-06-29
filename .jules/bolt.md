## 2025-03-05 - Lazy Load Client Blocks
**Learning:** Client-side block registry components marked with `'use client'` send the entire block library to the client on every page if they use static imports.
**Action:** Use `next/dynamic` to code-split and lazy-load block components in registry files to reduce the initial JS bundle size.

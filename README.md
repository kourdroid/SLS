# SLS Partner - Website & CMS

This repository contains the Next.js 15 (App Router) and Payload CMS 3.x project for SLS Partner, a logistics and supply chain consulting firm based in Casablanca, Morocco.

## Architecture Highlights
- **Framework**: Next.js 15 (React 19)
- **CMS**: Payload v3 (Headless Mode)
- **Database**: PostgreSQL (via `@payloadcms/db-postgres`)
- **Styling**: Tailwind CSS v4
- **Testing**: Vitest (Integration) & Playwright (E2E)

## Features
- **Dynamic Blocks**: 14+ custom layout blocks configurable from the CMS.
- **RBAC System**: Owner, Admin, and Editor roles with strict access controls.
- **Form Builder**: Server actions and honeypot validation for Contact and Newsletter submissions.
- **SEO Automations**: Dynamic Canonical URLs, French locale metadata generation, dynamic `sitemap.xml`, and `robots.txt`.
- **Global Settings**: CMS-managed Header navigation and Footer configurations.

## Setup & Running

1. **Install dependencies:**
   ```bash
   pnpm install
   ```
2. **Environment Variables:**
   Duplicate `.env.example` to `.env` and fill out your PostgreSQL `DATABASE_URL` and `PAYLOAD_SECRET`.
3. **Run Development Server:**
   ```bash
   pnpm dev
   ```
4. **Access the Admin Panel:**
   Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to manage the site content.

## Testing
- Integration Tests: `pnpm test:int`
- E2E Tests: `pnpm test:e2e`

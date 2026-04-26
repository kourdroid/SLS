# Quickstart: PayloadCMS Dynamic Components Integration

Ensure you have your Payload CMS secret keys and Supabase Postgres connection strings set up before beginning development testing.

## Local Configuration

1. **Environment Variables**: Add your database URL and Payload secret to `.env`.
```env
# Example .env additions
DATABASE_URL=postgres://[user]:[password]@[host]:[port]/[database]
PAYLOAD_SECRET=your-secure-random-secret
```

2. **Generate Next.js/Payload Installation Command**:
*(Note: As the project currently exists as a standard Next.js app, we will use standard Payload v3 installation scripts inside this repository).*
```bash
npx create-payload-app@latest
# Choose "Yes" to integrate directly into the existing Next.js app
```
Wait, alternatively, install manually:
```bash
pnpm install payload @payloadcms/db-postgres @payloadcms/next @payloadcms/richtext-lexical @payloadcms/plugin-form-builder graphql
```

3. **Type Generation**: Every time you modify a Payload collection schema (`src/payload.config.ts` or any collection), you must generate the typed schema.
```bash
pnpm payload generate:types
```

## Running the App

Start the development server. Next.js and Payload will spin up simultaneously.
```bash
pnpm dev
```
- Frontend paths: `localhost:3000/`
- Admin paths: `localhost:3000/admin`

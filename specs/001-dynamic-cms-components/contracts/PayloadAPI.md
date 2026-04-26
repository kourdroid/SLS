# API Contract: PayloadCMS Local API (RSC)

Because the project utilizes Payload v3 natively integrated into the Next.js App Router, the boundary between the Frontend (React Server Components) and the Backend (Payload CMS) is defined directly through the Payload Local API (`getPayload`) rather than standard HTTP endpoints.

## Server Component Page Fetching Contract

Next.js page routes (e.g., `app/(frontend)/[...slug]/page.tsx`) MUST fetch payload data natively using the `getPayload` Local API method.

**Query Pattern:**
```typescript
import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'

// To be used inside page.tsx or any RSC
export const fetchPageBySlug = async (slug: string) => {
  const payload = await getPayload({ config })
  
  const { docs } = await payload.find({
    collection: 'pages',
    where: {
      slug: { equals: slug }
    },
    limit: 1,
    // By omitting 'user' or setting overrideAccess: true, 
    // the system natively bypasses collection restrictions,
    // which is the desired standard for fetching public pages.
  })
  
  if (!docs[0]) return notFound()
  return docs[0]
}
```

## Global Configuration Fetching Contract

Globals (like Nav and Footer) are also fetched via the local API.

**Query Pattern:**
```typescript
export const fetchGlobals = async () => {
    const payload = await getPayload({ config })
    const header = await payload.findGlobal({ slug: 'header' })
    const footer = await payload.findGlobal({ slug: 'footer' })
    
    return { header, footer }
}
```

## Block Rendering Strategy

Every object in the `layout` array (retrieved from the page query) has a `blockType` explicitly injected by Payload. The frontend requires a dispatch function to map these blockTypes to React components.

**Contract Definition for Block Component Map:**
```typescript
import { Page } from '@/payload-types'
// Type mapped straight from the generated interface
type LayoutBlock = Page['layout'][0]

export const RenderBlocks: React.FC<{ layout: LayoutBlock[] }> = ({ layout }) => {
  if (!layout || layout.length === 0) return null;
  
  return (
    <>
      {layout.map((block, i) => {
        switch (block.blockType) {
          case 'heroBlock':
            return <HeroBlock key={i} {...block} />
          case 'servicesGridBlock':
            return <ServicesGridBlock key={i} {...block} />
          // Add remaining mappings
          default:
            return <div key={i}>Unknown block: {block.blockType}</div>
        }
      })}
    </>
  )
}
```

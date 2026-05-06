import type { CollectionConfig, FieldAccess } from 'payload'
import { isOwnerOrAdmin, isAuthenticated, anyone } from '@/access/roles'
import { allBlocks } from '@/blocks'

type UserWithRoles = { roles?: ('owner' | 'admin' | 'editor')[] }

/** Editors can read/update content inside blocks, but cannot restructure the layout array */
const canUpdateLayout: FieldAccess = ({ req }) => {
  const user = req.user as UserWithRoles | null
  return (
    user?.roles?.includes('owner') ||
    user?.roles?.includes('admin') ||
    false
  )
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    preview: (doc) => {
      if (doc?.slug) {
        return `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'}/${doc.slug}`
      }
      return null
    },
  },
  access: {
    /** Public can read published pages */
    read: ({ req }) => {
      const user = req.user as UserWithRoles | null
      if (user) return true
      return { _status: { equals: 'published' } }
    },
    create: isOwnerOrAdmin,
    update: isAuthenticated,
    delete: isOwnerOrAdmin,
  },
  versions: {
    drafts: {
      autosave: { interval: 375 },
    },
    maxPerDoc: 50,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero & Identity',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              label: 'Internal Title',
            },
            {
              name: 'slug',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              label: 'Slug (URL)',
              admin: {
                description: 'Unique URL identifier. E.g. "about" for /about. Use "home" for the homepage.',
              },
              hooks: {
                beforeValidate: [
                  ({ value, data }) => {
                    if (!value && data?.title) {
                      return (data.title as string)
                        .toLowerCase()
                        .normalize('NFD')
                        .replace(/[\u0300-\u036f]/g, '')
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, '')
                    }
                    return value
                  },
                ],
              },
            },
          ],
        },
        {
          label: 'Layout',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Layout (Blocks)',
              blocks: [...allBlocks],
              access: {
                update: canUpdateLayout,
              },
            },
          ],
        },
      ],
    },
  ],
}

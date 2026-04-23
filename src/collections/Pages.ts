import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/HeroBlock'
import { PartnersBlock } from '../blocks/PartnersBlock'
import { CompanyShowcaseBlock } from '../blocks/CompanyShowcaseBlock'
import { ServicesTabsBlock } from '../blocks/ServicesTabsBlock'
import { EcosystemBlock } from '../blocks/EcosystemBlock'
import { ServicesGridBlock } from '../blocks/ServicesGridBlock'
import { TestimonialsBlock } from '../blocks/TestimonialsBlock'
import { FAQBlock } from '../blocks/FAQBlock'
import { CtaBannerBlock } from '../blocks/CtaBannerBlock'
import { FormBlock } from '../blocks/FormBlock'
import { TextBlock } from '../blocks/TextBlock'
import { ImageBlock } from '../blocks/ImageBlock'
import { VideoBlock } from '../blocks/VideoBlock'
import { GalleryBlock } from '../blocks/GalleryBlock'
import { AccordionBlock } from '../blocks/AccordionBlock'
import {
  generateMetaDescription,
  generateMetaImageID,
  generateMetaTitle,
} from '../lib/seo/generation'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

const slugify = (input: string) =>
  input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

const lexicalFromText = (text: string) =>
  ({
    root: {
      type: 'root',
      version: 1,
      indent: 0,
      direction: 'ltr',
      format: '',
      children: [
        {
          type: 'paragraph',
          version: 1,
          indent: 0,
          direction: 'ltr',
          format: '',
          children: [
            {
              type: 'text',
              version: 1,
              mode: 'normal',
              style: '',
              detail: 0,
              format: 0,
              text,
            },
          ],
        },
      ],
    },
  }) as unknown

const lexicalToPlainText = (value: unknown): string => {
  if (!value || typeof value !== 'object') return ''
  const obj = value as Record<string, unknown>
  const root = obj.root
  if (!root || typeof root !== 'object') return ''

  const visit = (node: unknown): string => {
    if (!node) return ''
    if (typeof node !== 'object') return ''
    const n = node as Record<string, unknown>
    if (typeof n.text === 'string') return n.text
    if (Array.isArray(n.children)) return n.children.map(visit).join(' ')
    return ''
  }

  return visit(root).replace(/\s+/g, ' ').trim()
}

type BlockRow = Record<string, unknown>

const BLOCK_META_KEYS = new Set(['id', 'blockType', 'blockName'])

const asBlockArray = (value: unknown): BlockRow[] =>
  Array.isArray(value)
    ? value.filter((item): item is BlockRow => !!item && typeof item === 'object')
    : []

const getContentKeys = (block: BlockRow): string[] =>
  Object.keys(block).filter((key) => !BLOCK_META_KEYS.has(key))

const isLikelyPartialBlocksUpdate = (args: {
  incoming: unknown
  original: unknown
}): boolean => {
  const incoming = asBlockArray(args.incoming)
  const original = asBlockArray(args.original)

  if (incoming.length === 0 && original.length > 0) return true
  if (incoming.length === 0 || original.length === 0) return false
  if (incoming.length !== original.length) return false

  let sawThinRow = false

  for (let index = 0; index < incoming.length; index++) {
    const incomingBlock = incoming[index]
    const originalBlock = original[index]

    if (!incomingBlock || !originalBlock) return false
    if (incomingBlock.blockType !== originalBlock.blockType) return false

    const incomingContentKeys = getContentKeys(incomingBlock)
    const originalContentKeys = getContentKeys(originalBlock)

    if (incomingContentKeys.length < originalContentKeys.length) {
      sawThinRow = true
    }

    // If any incoming value differs from original, this is likely an intentional edit.
    const hasDifferentValue = incomingContentKeys.some(
      (key) => incomingBlock[key] !== originalBlock[key],
    )
    if (hasDifferentValue) return false
  }

  return sawThinRow
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  access: {
    read: () => true, // Publicly readable for rendering
    create: ({ req: { user } }) => {
      if (!user) return false
      return (
        user.roles?.includes('owner') ||
        user.roles?.includes('admin') ||
        user.roles?.includes('editor')
      )
    },
    update: ({ req: { user } }) => {
      if (!user) return false
      return (
        user.roles?.includes('owner') ||
        user.roles?.includes('admin') ||
        user.roles?.includes('editor')
      )
    },
    delete: ({ req: { user } }) => {
      if (!user) return false
      return user.roles?.includes('owner') || user.roles?.includes('admin')
    },
  },
  hooks: {
    beforeValidate: [
      ({ data, operation, originalDoc }) => {
        if (!data) return data
        if ((operation === 'create' || operation === 'update') && !data.slug) {
          const baseTitle =
            (typeof data.title === 'string' && data.title.trim()
              ? data.title
              : typeof originalDoc?.title === 'string'
                ? originalDoc.title
                : '') || ''

          if (baseTitle) {
            data.slug = slugify(baseTitle)
          }
        }

        if (process.env.SEO_AUTOFILL_ON_SAVE === 'true') {
          const meta =
            data.meta && typeof data.meta === 'object'
              ? (data.meta as Record<string, unknown>)
              : ({} satisfies Record<string, unknown>)

          if (!meta.title || typeof meta.title !== 'string' || !meta.title.trim()) {
            meta.title = generateMetaTitle({ doc: data, siteName: process.env.SEO_SITE_NAME })
          }

          if (
            !meta.description ||
            typeof meta.description !== 'string' ||
            !meta.description.trim()
          ) {
            meta.description = generateMetaDescription({ doc: data })
          }

          if (!meta.image) {
            const image = generateMetaImageID({ doc: data })
            if (image) meta.image = image
          }

          data.meta = meta
        }

        const heroBlocks = Array.isArray(data.hero) ? data.hero : []
        const originalHeroBlocks = Array.isArray(originalDoc?.hero)
          ? (originalDoc?.hero as unknown[])
          : []

        const normalizedHero = heroBlocks.map((block, idx) => {
          if (!block || typeof block !== 'object') return block
          const b = block as Record<string, unknown>
          const original = originalHeroBlocks[idx]
          const originalObj =
            original && typeof original === 'object'
              ? (original as Record<string, unknown>)
              : undefined

          if (b.blockType !== 'hero') return block

          const title =
            typeof b.title === 'string'
              ? b.title
              : typeof originalObj?.title === 'string'
                ? originalObj.title
                : ''
          const subtitle =
            typeof b.subtitle === 'string'
              ? b.subtitle
              : typeof originalObj?.subtitle === 'string'
                ? originalObj.subtitle
                : ''

          const titleRich = b.titleRich ?? originalObj?.titleRich
          const subtitleRich = b.subtitleRich ?? originalObj?.subtitleRich

          if (!b.title && titleRich) {
            const text = lexicalToPlainText(titleRich)
            if (text) b.title = text
          }

          if (!b.subtitle && subtitleRich) {
            const text = lexicalToPlainText(subtitleRich)
            if (text) b.subtitle = text
          }

          if (!b.titleRich && title) {
            b.titleRich = lexicalFromText(title)
          }

          if (!b.subtitleRich && subtitle) {
            b.subtitleRich = lexicalFromText(subtitle)
          }

          return b
        })

        data.hero = normalizedHero as unknown
        return data
      },
    ],
    beforeChange: [
      ({ req, data, originalDoc, operation }) => {
        if (
          originalDoc &&
          typeof originalDoc === 'object' &&
          'layout' in data &&
          isLikelyPartialBlocksUpdate({
            incoming: data.layout,
            original: (originalDoc as Record<string, unknown>).layout,
          })
        ) {
          delete data.layout
        }

        if (
          originalDoc &&
          typeof originalDoc === 'object' &&
          'hero' in data &&
          isLikelyPartialBlocksUpdate({
            incoming: data.hero,
            original: (originalDoc as Record<string, unknown>).hero,
          })
        ) {
          delete data.hero
        }

        // Enforce structural restriction for Editors on Update
        if (
          operation === 'update' &&
          req.user?.roles?.includes('editor') &&
          !req.user?.roles?.includes('owner') &&
          !req.user?.roles?.includes('admin')
        ) {
          if ('layout' in data && originalDoc?.layout) {
            const originalLayout = Array.isArray(originalDoc.layout)
              ? (originalDoc.layout as Array<{ blockType?: string }>)
              : []
            const nextLayout = Array.isArray(data.layout)
              ? (data.layout as Array<{ blockType?: string }>)
              : []
            const structureChanged =
              originalLayout.length !== nextLayout.length ||
              originalLayout.some(
                (block: { blockType?: string }, index: number) =>
                  block.blockType !== nextLayout[index]?.blockType,
              )

            if (structureChanged) {
              // Payload admin saves can submit partial block arrays while switching tabs.
              // Ignore the incoming layout change so partial publish payloads cannot wipe blocks.
              delete data.layout
            }
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
            },
            {
              name: 'hero',
              type: 'blocks',
              maxRows: 1,
              blocks: [HeroBlock],
            },
          ],
        },
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              required: false,
              blocks: [
                TextBlock,
                ImageBlock,
                VideoBlock,
                GalleryBlock,
                AccordionBlock,
                PartnersBlock,
                CompanyShowcaseBlock,
                ServicesTabsBlock,
                EcosystemBlock,
                ServicesGridBlock,
                TestimonialsBlock,
                FAQBlock,
                CtaBannerBlock,
                FormBlock,
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'slug',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              admin: {
                description: 'URL segment (e.g. consulting for /services/consulting)',
              },
            },
            {
              name: 'meta',
              type: 'group',
              fields: [
                MetaTitleField({ hasGenerateFn: true }),
                MetaDescriptionField({ hasGenerateFn: true }),
                MetaImageField({ relationTo: 'media', hasGenerateFn: true }),
                {
                  name: 'focusKeyword',
                  type: 'text',
                },
                {
                  name: 'analysis',
                  type: 'ui',
                  admin: {
                    components: {
                      Field: '/components/admin/seo/SEOAnalysis#SEOAnalysis',
                    },
                  },
                },
                PreviewField({
                  hasGenerateFn: true,
                  titlePath: 'meta.title',
                  descriptionPath: 'meta.description',
                }),
                OverviewField({
                  titlePath: 'meta.title',
                  descriptionPath: 'meta.description',
                  imagePath: 'meta.image',
                }),
              ],
            },
            {
              name: 'openGraph',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                },
                {
                  name: 'description',
                  type: 'textarea',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

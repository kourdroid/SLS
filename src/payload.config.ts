import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import {
  generateMetaDescription,
  generateMetaImageID,
  generateMetaTitle,
  generateURL,
} from './lib/seo/generation'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  onInit: async (payload) => {
    const pageSize = Number(process.env.USER_ROLES_BACKFILL_PAGE_SIZE || '200')
    if (!Number.isFinite(pageSize) || pageSize <= 0) return

    try {
      let page = 1
      while (true) {
        const result = await payload.find({
          collection: 'users',
          limit: pageSize,
          page,
          depth: 0,
          overrideAccess: true,
        })

        const docs = result.docs as unknown as Array<{ id: number; roles?: unknown }>
        const updates = docs.filter(
          (doc) =>
            !Array.isArray(doc.roles) || (Array.isArray(doc.roles) && doc.roles.length === 0),
        )

        for (const doc of updates) {
          await payload.update({
            collection: 'users',
            id: doc.id,
            data: { roles: ['editor'] },
            overrideAccess: true,
          })
        }

        if (!result.hasNextPage) break
        page = result.nextPage ?? page + 1
      }
    } catch {
      return
    }
  },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      url: ({ data }) => {
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
        const id =
          typeof data?.id === 'string' || typeof data?.id === 'number' ? String(data.id) : ''
        const slug = typeof data?.slug === 'string' ? data.slug : ''

        const secret = process.env.PAYLOAD_LIVE_PREVIEW_SECRET || ''
        if (id && secret)
          return `${siteUrl}/preview/pages/${id}?secret=${encodeURIComponent(secret)}`

        if (!slug) return siteUrl
        if (slug === 'index') return `${siteUrl}/`
        return `${siteUrl}/${slug}`
      },
      collections: ['pages'],
      breakpoints: [
        { label: 'Desktop', name: 'desktop', width: 1280, height: 800 },
        { label: 'Tablet', name: 'tablet', width: 834, height: 1112 },
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
      ],
    },
  },
  collections: [Users, Media, Pages],
  globals: [Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [
    formBuilderPlugin({
      fields: {
        payment: false,
      },
      formOverrides: {
        fields: ({ defaultFields }) => [...defaultFields],
      },
      formSubmissionOverrides: {
        hooks: {
          afterChange: [
            async ({ doc, operation, req }) => {
              if (operation === 'create') {
                try {
                  const form = await req.payload.findByID({
                    collection: 'forms',
                    id: typeof doc.form === 'string' ? doc.form : doc.form.id,
                    depth: 0,
                    req,
                  })

                  if (form?.title) {
                    console.log(`[Form Submission] New submission for: ${form.title}`)
                  }

                  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
                    const nodemailer = await import('nodemailer').then((m) => m.default || m)

                    const transporter = nodemailer.createTransport({
                      host: process.env.SMTP_HOST,
                      port: parseInt(process.env.SMTP_PORT || '587'),
                      secure: process.env.SMTP_SECURE === 'true',
                      auth: {
                        user: process.env.SMTP_USER,
                        pass: process.env.SMTP_PASS,
                      },
                    })

                    const submissionData = Object.entries(doc.formData || {})
                      .map(([key, value]) => `${key}: ${value}`)
                      .join('\n')

                    await transporter.sendMail({
                      from: process.env.SMTP_FROM || process.env.SMTP_USER,
                      to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
                      subject: `Nouvelle soumission: ${form?.title || 'Formulaire'}`,
                      text: `Nouvelle soumission reçue:\n\n${submissionData}`,
                    })
                  }
                } catch (error) {
                  console.error('[Form Submission] Error sending notification:', error)
                }
              }
              return doc
            },
          ],
        },
      },
    }),
    seoPlugin({
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => generateMetaTitle({ doc, siteName: process.env.SEO_SITE_NAME }),
      generateDescription: ({ doc }) => generateMetaDescription({ doc }),
      generateURL: ({ doc }) => generateURL({ doc, siteUrl: process.env.NEXT_PUBLIC_SITE_URL }),
      generateImage: ({ doc }) => generateMetaImageID({ doc }),
    }),
  ],
})

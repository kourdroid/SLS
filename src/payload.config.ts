import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import nodemailer from 'nodemailer'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './collections/Media'
import { NewsletterSubscribers } from './collections/NewsletterSubscribers'
import { Pages } from './collections/Pages'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      breakpoints: [
        { name: 'mobile', height: 667, label: 'Mobile', width: 375 },
        { name: 'tablet', height: 1024, label: 'Tablet', width: 768 },
        { name: 'desktop', height: 900, label: 'Desktop', width: 1440 },
      ],
      collections: ['pages'],
      url: ({ collectionConfig, data }) => {
        const baseUrl = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000'
        if (collectionConfig?.slug === 'pages') {
          const slug = data?.slug as string | undefined
          if (!slug || slug === '/') {
            return baseUrl
          }
          return `${baseUrl}/${slug}`
        }
        return baseUrl
      },
    },
    meta: {
      titleSuffix: '— SLS Partner Admin',
    },
    user: Users.slug,
  },

  collections: [Users, Media, Pages, NewsletterSubscribers],

  globals: [Header, Footer],

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || '',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations,
  }),

  sharp,

  /** Email transport — configured via env vars */
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM_ADDRESS ?? 'no-reply@slspartner.ma',
        defaultFromName: process.env.EMAIL_FROM_NAME ?? 'SLS Partner',
        transportOptions: {
          auth: {
            pass: process.env.SMTP_PASS,
            user: process.env.SMTP_USER,
          },
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT ?? 587),
        },
      })
    : undefined,

  plugins: [
    seoPlugin({
      collections: ['pages'],
      generateDescription: ({ doc }) => doc?.meta?.description || '',
      generateTitle: ({ doc }) =>
        doc?.meta?.title || doc?.title
          ? `${doc.meta?.title || doc.title} | SLS Partner`
          : 'SLS Partner',
      generateURL: ({ doc }) => {
        const slug = doc?.slug as string | undefined
        return slug
          ? `${process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma'}/${slug === '/' ? '' : slug}`
          : (process.env.NEXT_PUBLIC_SERVER_URL ?? 'https://slspartner.ma')
      },
      tabbedUI: true,
      uploadsCollection: 'media',
    }),

    formBuilderPlugin({
      fields: {
        checkbox: true,
        country: false,
        email: true,
        message: true,
        number: true,
        payment: false,
        select: true,
        state: false,
        text: true,
        textarea: true,
      },
      formSubmissionOverrides: {
        access: {
          create: () => true,
          read: ({ req }) => Boolean(req.user),
        },
      },
    }),
  ],
})

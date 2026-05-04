import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    return [
      // Legacy duplicate service routes → canonical /services/* (301 permanent)
      { source: '/consulting', destination: '/services/consulting', permanent: true },
      { source: '/3pl', destination: '/services/3pl', permanent: true },
      { source: '/formation', destination: '/services/formation', permanent: true },
      // Stub routes linked from UI but with no pages yet
      { source: '/services', destination: '/#services', permanent: false },
      { source: '/solutions', destination: '/#services', permanent: false },
      { source: '/audit', destination: '/contact', permanent: false },
      // Legacy legal URL variant
      { source: '/politique', destination: '/politique-de-confidentialite', permanent: true },
      { source: '/mentions', destination: '/mentions-legales', permanent: true },
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })

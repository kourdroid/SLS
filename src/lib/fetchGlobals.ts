import { getPayload } from 'payload'
import configPromise from '@/payload.config'

export async function fetchHeader() {
  const payload = await getPayload({ config: configPromise })
  try {
    const header = await payload.findGlobal({
      slug: 'header',
      overrideAccess: false,
    })
    return header
  } catch (error) {
    console.error('Error fetching global Header', error)
    return null
  }
}

export async function fetchFooter() {
  const payload = await getPayload({ config: configPromise })
  try {
    const footer = await payload.findGlobal({
      slug: 'footer',
      overrideAccess: false,
    })
    return footer
  } catch (error) {
    console.error('Error fetching global Footer', error)
    return null
  }
}

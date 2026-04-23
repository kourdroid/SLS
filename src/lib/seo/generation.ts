type DocLike = Record<string, unknown>

const getString = (value: unknown): string => (typeof value === 'string' ? value : '')

const normalizeWhitespace = (value: string) => value.replace(/\s+/g, ' ').trim()

const truncateAtWordBoundary = (value: string, max: number) => {
  if (value.length <= max) return value
  const sliced = value.slice(0, max)
  const lastSpace = sliced.lastIndexOf(' ')
  if (lastSpace < Math.floor(max * 0.6)) return sliced.trim()
  return sliced.slice(0, lastSpace).trim()
}

const extractRelationshipID = (value: unknown): number | string | undefined => {
  if (typeof value === 'string' || typeof value === 'number') return value
  if (!value || typeof value !== 'object') return undefined
  const v = value as Record<string, unknown>
  const id = v.id
  if (typeof id === 'string' || typeof id === 'number') return id
  return undefined
}

const collectTextFromUnknown = (value: unknown, depth = 0): string => {
  if (!value) return ''
  if (depth > 40) return ''

  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return ''

  if (Array.isArray(value)) {
    return normalizeWhitespace(value.map((v) => collectTextFromUnknown(v, depth + 1)).join(' '))
  }

  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if (typeof obj.text === 'string') return obj.text
    if (obj.root && typeof obj.root === 'object') return collectTextFromUnknown(obj.root, depth + 1)
    if (obj.children && Array.isArray(obj.children))
      return collectTextFromUnknown(obj.children, depth + 1)
    if (obj.content && Array.isArray(obj.content)) return collectTextFromUnknown(obj.content, depth + 1)
    if (obj.items && Array.isArray(obj.items)) return collectTextFromUnknown(obj.items, depth + 1)

    const allowedKeys = new Set([
      'title',
      'subtitle',
      'heading',
      'subheading',
      'description',
      'quote',
      'author',
      'role',
      'question',
      'answer',
      'label',
      'body',
      'text',
    ])

    return normalizeWhitespace(
      Object.entries(obj)
        .map(([k, v]) => {
          if (allowedKeys.has(k)) return collectTextFromUnknown(v, depth + 1)
          return ''
        })
        .filter(Boolean)
        .join(' '),
    )
  }

  return ''
}

export const generateMetaTitle = (args: { doc: unknown; siteName?: string }): string => {
  const doc = (args.doc && typeof args.doc === 'object' ? (args.doc as DocLike) : {}) satisfies DocLike
  const title = normalizeWhitespace(getString(doc.title))
  const siteName = normalizeWhitespace(getString(args.siteName))

  if (!title && !siteName) return ''
  if (!title) return truncateAtWordBoundary(siteName, 60)
  if (!siteName) return truncateAtWordBoundary(title, 60)

  return truncateAtWordBoundary(`${title} | ${siteName}`, 60)
}

export const generateMetaDescription = (args: { doc: unknown }): string => {
  const doc = (args.doc && typeof args.doc === 'object' ? (args.doc as DocLike) : {}) satisfies DocLike

  const title = getString(doc.title)
  const hero = doc.hero
  const layout = doc.layout

  const text = normalizeWhitespace(
    [title, collectTextFromUnknown(hero), collectTextFromUnknown(layout)].filter(Boolean).join(' '),
  )

  return truncateAtWordBoundary(text, 160)
}

export const generateURL = (args: { doc: unknown; siteUrl?: string }): string => {
  const doc = (args.doc && typeof args.doc === 'object' ? (args.doc as DocLike) : {}) satisfies DocLike
  const siteUrl = normalizeWhitespace(getString(args.siteUrl))
  if (!siteUrl) return ''

  const slug = normalizeWhitespace(getString(doc.slug))
  if (!slug) return siteUrl
  if (slug === 'index') return `${siteUrl}/`
  return `${siteUrl}/${slug}`
}

export const generateMetaImageID = (args: { doc: unknown }): number | string | '' => {
  const doc = (args.doc && typeof args.doc === 'object' ? (args.doc as DocLike) : {}) satisfies DocLike

  const hero = doc.hero
  if (Array.isArray(hero) && hero.length > 0) {
    const first = hero[0]
    if (first && typeof first === 'object') {
      const image = extractRelationshipID((first as DocLike).image)
      if (image !== undefined) return image
    }
  }

  const layout = doc.layout
  if (Array.isArray(layout)) {
    for (const block of layout) {
      if (!block || typeof block !== 'object') continue
      const b = block as DocLike
      if (b.blockType === 'image') {
        const image = extractRelationshipID(b.image)
        if (image !== undefined) return image
      }
      if (b.blockType === 'gallery' && Array.isArray(b.images)) {
        const firstImage = b.images[0]
        if (firstImage && typeof firstImage === 'object') {
          const image = extractRelationshipID((firstImage as DocLike).image)
          if (image !== undefined) return image
        }
      }
    }
  }

  return ''
}

import React from 'react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'

let fieldsState: Record<string, { value?: unknown } | undefined> = {}

vi.mock('@payloadcms/ui', () => {
  return {
    useFormFields: (selector: (args: [Record<string, { value?: unknown } | undefined>]) => unknown) => {
      return selector([fieldsState])
    },
  }
})

import { SEOAnalysis } from '@/components/admin/seo/SEOAnalysis'

describe('SEOAnalysis', () => {
  beforeEach(() => {
    fieldsState = {}
  })

  it('renders meta length badges', () => {
    fieldsState = {
      'meta.title': { value: 'A'.repeat(55) },
      'meta.description': { value: 'B'.repeat(155) },
      'meta.focusKeyword': { value: 'supply chain' },
      title: { value: 'Page Title' },
      hero: { value: [] },
      layout: { value: [] },
    }

    render(<SEOAnalysis />)

    expect(screen.getByText(/Meta title: 55/)).toBeDefined()
    expect(screen.getByText(/Meta description: 155/)).toBeDefined()
  })

  it('calculates keyword density from form content', () => {
    fieldsState = {
      'meta.title': { value: 'Title' },
      'meta.description': { value: 'Description' },
      'meta.focusKeyword': { value: 'logistique' },
      title: { value: 'Logistique' },
      hero: {
        value: [
          {
            blockType: 'hero',
            titleRich: { root: { children: [{ children: [{ text: 'Logistique logistique' }] }] } },
            subtitleRich: { root: { children: [{ children: [{ text: 'Autre texte' }] }] } },
          },
        ],
      },
      layout: {
        value: [
          {
            blockType: 'text',
            content: { root: { children: [{ children: [{ text: 'Logistique' }] }] } },
          },
        ],
      },
    }

    render(<SEOAnalysis />)

    expect(screen.getByText(/Focus keyword:/)).toBeDefined()
    expect(screen.getByText(/Keyword density:/)).toBeDefined()
  })
})


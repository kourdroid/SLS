'use client'

import React, { useMemo } from 'react'
import { useFormFields } from '@payloadcms/ui'

type FormField = {
  value?: unknown
}

type FieldsState = Record<string, FormField | undefined>

type ScoreLevel = 'good' | 'warn' | 'bad'

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')

const stripNonWord = (value: string) => value.replace(/[^\p{L}\p{N}\s-]+/gu, ' ')

const toWords = (value: string) =>
  stripNonWord(normalize(value))
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean)

const countOccurrences = (words: string[], keywordWords: string[]) => {
  if (keywordWords.length === 0) return 0
  if (keywordWords.length === 1) {
    const target = keywordWords[0]
    return words.reduce((acc, w) => (w === target ? acc + 1 : acc), 0)
  }

  let count = 0
  for (let i = 0; i <= words.length - keywordWords.length; i++) {
    let match = true
    for (let j = 0; j < keywordWords.length; j++) {
      if (words[i + j] !== keywordWords[j]) {
        match = false
        break
      }
    }
    if (match) count++
  }
  return count
}

const getString = (value: unknown): string => (typeof value === 'string' ? value : '')

const collectTextFromUnknown = (value: unknown): string => {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (typeof value === 'number' || typeof value === 'boolean') return ''
  if (Array.isArray(value)) return value.map(collectTextFromUnknown).join(' ')
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>
    if (typeof obj.text === 'string') return obj.text
    if (obj.root && typeof obj.root === 'object') return collectTextFromUnknown(obj.root)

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

    return Object.entries(obj)
      .map(([k, v]) => {
        if (allowedKeys.has(k)) return collectTextFromUnknown(v)
        if (k === 'children') return collectTextFromUnknown(v)
        if (k === 'content') return collectTextFromUnknown(v)
        if (k === 'items') return collectTextFromUnknown(v)
        if (k === 'paragraphs') return collectTextFromUnknown(v)
        if (k === 'testimonials') return collectTextFromUnknown(v)
        if (k === 'cards') return collectTextFromUnknown(v)
        if (k === 'services') return collectTextFromUnknown(v)
        if (k === 'tabs') return collectTextFromUnknown(v)
        return ''
      })
      .filter(Boolean)
      .join(' ')
  }
  return ''
}

const scoreForLength = (len: number, min: number, max: number): ScoreLevel => {
  if (len === 0) return 'bad'
  if (len < min) return 'warn'
  if (len > max) return 'warn'
  return 'good'
}

const scoreForDensity = (density: number): ScoreLevel => {
  if (!Number.isFinite(density)) return 'bad'
  if (density < 0.3) return 'warn'
  if (density > 3) return 'warn'
  return 'good'
}

const badgeClass = (level: ScoreLevel) => {
  if (level === 'good') return 'bg-green-100 text-green-800 border-green-200'
  if (level === 'warn') return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  return 'bg-red-100 text-red-800 border-red-200'
}

export function SEOAnalysis() {
  const metaTitle = useFormFields(([fields]) => fields['meta.title'] as FormField | undefined)
  const metaDescription = useFormFields(([fields]) => fields['meta.description'] as FormField | undefined)
  const focusKeyword = useFormFields(([fields]) => fields['meta.focusKeyword'] as FormField | undefined)

  const pageTitle = useFormFields(([fields]) => fields['title'] as FormField | undefined)
  const heroBlock = useFormFields(([fields]) => fields['hero'] as FormField | undefined)
  const layoutBlocks = useFormFields(([fields]) => fields['layout'] as FormField | undefined)

  const analysis = useMemo(() => {
    const title = getString(metaTitle?.value)
    const description = getString(metaDescription?.value)
    const keyword = getString(focusKeyword?.value).trim()

    const contentText = [
      getString(pageTitle?.value),
      collectTextFromUnknown(heroBlock?.value),
      collectTextFromUnknown(layoutBlocks?.value),
    ]
      .filter(Boolean)
      .join(' ')

    const keywordWords = toWords(keyword)
    const words = toWords(contentText)
    const occurrences = countOccurrences(words, keywordWords)
    const density = words.length > 0 ? (occurrences / words.length) * 100 : 0

    return {
      title,
      description,
      keyword,
      counts: {
        title: title.length,
        description: description.length,
        words: words.length,
        occurrences,
        density,
      },
      scores: {
        title: scoreForLength(title.length, 50, 60),
        description: scoreForLength(description.length, 150, 160),
        density: scoreForDensity(density),
      },
    }
  }, [
    metaTitle?.value,
    metaDescription?.value,
    focusKeyword?.value,
    pageTitle?.value,
    heroBlock?.value,
    layoutBlocks?.value,
  ])

  return (
    <div style={{ padding: 12 }} role="region" aria-label="SEO analysis">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <span
          className={`inline-flex items-center border px-2 py-1 rounded text-xs font-medium ${badgeClass(
            analysis.scores.title,
          )}`}
        >
          Meta title: {analysis.counts.title}
        </span>
        <span
          className={`inline-flex items-center border px-2 py-1 rounded text-xs font-medium ${badgeClass(
            analysis.scores.description,
          )}`}
        >
          Meta description: {analysis.counts.description}
        </span>
        <span
          className={`inline-flex items-center border px-2 py-1 rounded text-xs font-medium ${badgeClass(
            analysis.scores.density,
          )}`}
        >
          Keyword density: {analysis.counts.density.toFixed(2)}% ({analysis.counts.occurrences})
        </span>
      </div>

      <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.4 }}>
        <div>
          Focus keyword: <strong>{analysis.keyword || '—'}</strong>
        </div>
        <div>
          Content words analyzed: <strong>{analysis.counts.words}</strong>
        </div>
      </div>
    </div>
  )
}

export default SEOAnalysis

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  clearLocalProgress,
  loadLocalProgress,
  saveLocalProgress,
} from '@/lib/assessments/storage'

describe('local assessment progress', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-09-18T08:30:00.000Z'))
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('stores and loads a versioned progress record under the assessment slug', () => {
    expect(saveLocalProgress('sample', { answers: { q1: 1 } })).toBe(true)

    expect(localStorage.getItem('colorloops.assessment.sample')).toBe(
      JSON.stringify({
        version: 1,
        slug: 'sample',
        answers: { q1: 1 },
        updatedAt: '2026-09-18T08:30:00.000Z',
      }),
    )
    expect(loadLocalProgress('sample')).toEqual({
      version: 1,
      slug: 'sample',
      answers: { q1: 1 },
      updatedAt: '2026-09-18T08:30:00.000Z',
    })
  })

  it('returns null when no progress exists', () => {
    expect(loadLocalProgress('missing')).toBeNull()
  })

  it('rejects corrupt, stale, or mismatched stored records', () => {
    localStorage.setItem('colorloops.assessment.corrupt', '{')
    localStorage.setItem(
      'colorloops.assessment.stale',
      JSON.stringify({
        version: 0,
        slug: 'stale',
        answers: { q1: 1 },
        updatedAt: '2026-09-18T08:30:00.000Z',
      }),
    )
    localStorage.setItem(
      'colorloops.assessment.expected',
      JSON.stringify({
        version: 1,
        slug: 'different',
        answers: { q1: 1 },
        updatedAt: '2026-09-18T08:30:00.000Z',
      }),
    )

    expect(loadLocalProgress('corrupt')).toBeNull()
    expect(loadLocalProgress('stale')).toBeNull()
    expect(loadLocalProgress('expected')).toBeNull()
  })

  it('rejects stored answers with non-numeric values', () => {
    localStorage.setItem(
      'colorloops.assessment.invalid',
      JSON.stringify({
        version: 1,
        slug: 'invalid',
        answers: { q1: 'one' },
        updatedAt: '2026-09-18T08:30:00.000Z',
      }),
    )

    expect(loadLocalProgress('invalid')).toBeNull()
  })

  it.each([
    ['date-only', '2026-09-18'],
    ['offset timestamp', '2026-09-18T16:30:00+08:00'],
  ])('rejects a non-canonical %s updatedAt value', (slug, updatedAt) => {
    localStorage.setItem(
      `colorloops.assessment.${slug}`,
      JSON.stringify({
        version: 1,
        slug,
        answers: { q1: 1 },
        updatedAt,
      }),
    )

    expect(loadLocalProgress(slug)).toBeNull()
  })

  it('clears only the requested assessment record', () => {
    saveLocalProgress('first', { answers: { q1: 1 } })
    saveLocalProgress('second', { answers: { q1: 2 } })

    expect(clearLocalProgress('first')).toBe(true)
    expect(loadLocalProgress('first')).toBeNull()
    expect(loadLocalProgress('second')?.answers).toEqual({ q1: 2 })
  })

  it('fails closed when browser storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Storage disabled', 'SecurityError')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage full', 'QuotaExceededError')
    })
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new DOMException('Storage disabled', 'SecurityError')
    })

    expect(saveLocalProgress('sample', { answers: { q1: 1 } })).toBe(false)
    expect(loadLocalProgress('sample')).toBeNull()
    expect(clearLocalProgress('sample')).toBe(false)

  })
})

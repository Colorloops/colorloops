import { getJournalEntry, journalEntries } from '@/content/journal'

const APPROVED_CATEGORIES = [
  '情绪与自我',
  '关系与边界',
  '成长与选择',
  '心理书架',
] as const

describe('journal content', () => {
  it('provides one complete, independently addressable entry in every approved category', () => {
    expect(new Set(journalEntries.map((entry) => entry.slug)).size).toBe(journalEntries.length)
    expect(new Set(journalEntries.map((entry) => entry.category))).toEqual(new Set(APPROVED_CATEGORIES))

    for (const entry of journalEntries) {
      expect(entry.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(entry.readingMinutes).toBeGreaterThan(0)
      expect(entry.dek.length).toBeGreaterThan(0)
      expect(entry.body.length).toBeGreaterThan(0)
      expect(entry.shareImage).toMatch(/^\/[^\s]+$/)
      expect(entry.shareImage).toBe('/assets/colorloops-brand-share.png')
      expect(Number.isNaN(Date.parse(entry.publishedAt))).toBe(false)
    }
  })

  it('looks up an entry by slug and returns undefined for an unknown slug', () => {
    expect(getJournalEntry('when-rest-feels-unearned')?.title).toBe('当休息似乎需要被证明')
    expect(getJournalEntry('not-a-journal-entry')).toBeUndefined()
  })
})

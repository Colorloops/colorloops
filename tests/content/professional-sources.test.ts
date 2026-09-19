import { professionalSources } from '@/content/assessments/professional/sources'
import { assessmentRegistry } from '@/lib/assessments/registry'

const slugs = ['phq-9', 'gad-7', 'rses', 'asrs-6', 'pbi'] as const

describe('professional assessment source release evidence', () => {
  it.each(slugs)('requires traceable source and unresolved release gates for %s', (slug) => {
    const source = professionalSources[slug]
    expect(source.slug).toBe(slug)
    expect(source.originalSourceUrl).toMatch(/^https:\/\//)
    expect(source.rightsBasis.length).toBeGreaterThan(20)
    expect(source.scoringReference.length).toBeGreaterThan(0)
    expect(source.requiredCitation.length).toBeGreaterThan(0)
    expect(source.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(source.chineseSource.note.length).toBeGreaterThan(0)
    expect(source.safety.note.length).toBeGreaterThan(0)
    expect(source.evidence.length).toBeGreaterThan(0)
    for (const evidence of source.evidence) {
      expect(evidence.url).toMatch(/^https:\/\//)
      expect(evidence.accessedAt).toBe(source.reviewedAt)
      expect(evidence.supports.length).toBeGreaterThan(0)
    }
    if (source.release === 'blocked') {
      expect(source.releaseGates.length).toBeGreaterThan(0)
      expect(assessmentRegistry.some((definition) => definition.slug === slug)).toBe(false)
    } else {
      expect(source.releaseGates).toEqual([])
      expect(source.chineseSource.status).toBe('verified')
      expect(source.safety.status).toBe('reviewed')
    }
  })

  it('has a released manifest for every production professional definition', () => {
    for (const definition of assessmentRegistry.filter((entry) => entry.kind === 'professional')) {
      const source = professionalSources[definition.slug as keyof typeof professionalSources]
      expect(source, `Missing manifest for ${definition.slug}`).toBeDefined()
      expect(source.release).toBe('released')
    }
  })
})

import { assessmentRegistry } from '@/lib/assessments/registry'
import type { AssessmentDefinition } from '@/lib/assessments/types'

const emptyRegistrySlug = '__no-published-assessments__'

export function getStaticAssessmentParams(registry: readonly AssessmentDefinition[] = assessmentRegistry) {
  const published = registry.filter((entry) => entry.release !== 'blocked').map(({ slug }) => ({ slug }))
  return published.length ? published : [{ slug: emptyRegistrySlug }]
}

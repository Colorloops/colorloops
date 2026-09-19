import type { AssessmentDefinition } from './types'
import { explorations } from '@/content/assessments/explorations'

// Definitions are added here only after their content and release evidence are reviewed.
export const assessmentRegistry: readonly AssessmentDefinition[] = [...explorations]

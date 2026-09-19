'use client'

import { useSyncExternalStore } from 'react'
import { loadLocalProgress } from '@/lib/assessments/storage'
import type { AssessmentAnswers, AssessmentDefinition, StoredAssessmentProgress } from '@/lib/assessments/types'

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener)
  return () => window.removeEventListener('storage', listener)
}

export function useLocalAnswers(assessment: AssessmentDefinition): AssessmentAnswers {
  // A primitive snapshot stays stable and starts empty during server rendering.
  const serialized = useSyncExternalStore(subscribe, () => JSON.stringify(loadLocalProgress(assessment.slug)), () => 'null')
  const stored = JSON.parse(serialized) as StoredAssessmentProgress | null
  return Object.fromEntries(assessment.questions.flatMap((question) => {
    const answer = stored?.answers[question.id]
    return answer !== undefined && question.options.some((option) => option.value === answer)
      ? [[question.id, answer]] : []
  }))
}

import { professionalSources } from '@/content/assessments/professional/sources'
import { assessmentRegistry } from '@/lib/assessments/registry'
import { evaluateSafety } from '@/lib/assessments/safety'
import type { AssessmentAnswers } from '@/lib/assessments/types'
import { exploration } from '../fixtures/assessment'
import { safetyAssessment } from '../fixtures/safety-assessment'

describe('professional release gate', () => {
  it.each(['phq-9', 'gad-7', 'rses', 'asrs-6', 'pbi'] as const)('keeps blocked %s absent from the production registry', (slug) => {
    expect(professionalSources[slug].release).toBe('blocked')
    expect(assessmentRegistry.find((definition) => definition.slug === slug)).toBeUndefined()
  })
})

describe('generic safety evaluation using synthetic rules, not scale scoring', () => {
  it('keeps the disclaimer without interpreting absent rules or unanswered items as reassurance', () => {
    expect(evaluateSafety(exploration, {})).toEqual({ level: 'standard', message: exploration.safety.disclaimer, resources: [] })
    expect(evaluateSafety(safetyAssessment, {})).toEqual({ level: 'standard', message: '测试提示不是安全结论。', resources: [] })
    expect(evaluateSafety(safetyAssessment, { q1: 0 })).toMatchObject({ level: 'standard' })
  })

  it('evaluates partial answers immediately and gives urgent rules priority regardless of order', () => {
    expect(evaluateSafety(safetyAssessment, { q2: 1 })).toMatchObject({ level: 'elevated', message: '合成关注提示' })
    expect(evaluateSafety(safetyAssessment, { q1: 1 })).toMatchObject({ level: 'urgent', message: '合成紧急提示' })
    expect(evaluateSafety(safetyAssessment, { q1: 1, q2: 1 })).toMatchObject({ level: 'urgent' })
  })

  it('uses raw selected options even when scoring reverses a question', () => {
    const reversed = { ...safetyAssessment, questions: safetyAssessment.questions.map((question) => ({ ...question, reverse: true })) }
    expect(evaluateSafety(reversed, { q1: 1 })).toMatchObject({ level: 'urgent' })
    expect(evaluateSafety(reversed, { q1: 0 })).toMatchObject({ level: 'standard' })
  })

  it.each<AssessmentAnswers>([{ q1: 99 }, { q1: NaN }, { unknown: 1 }])('rejects malformed answers instead of returning a standard outcome: %j', (answers) => {
    expect(() => evaluateSafety(safetyAssessment, answers)).toThrow(/answer/i)
  })

  it('rejects rules that reference unknown questions or unavailable answer options', () => {
    const rule = safetyAssessment.safety.answerRules![0]
    for (const invalid of [{ ...rule, questionId: 'missing' }, { ...rule, values: [99] }]) {
      expect(() => evaluateSafety({ ...safetyAssessment, safety: { ...safetyAssessment.safety, answerRules: [invalid] } }, {})).toThrow(/safety rule/i)
    }
  })
})

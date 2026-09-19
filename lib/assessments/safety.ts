import type { AssessmentAnswers, AssessmentDefinition, SafetyOutcome } from './types'

export function evaluateSafety(definition: AssessmentDefinition, answers: AssessmentAnswers): SafetyOutcome {
  const questions = new Map(definition.questions.map((question) => [question.id, question]))
  for (const [questionId, value] of Object.entries(answers)) {
    const question = questions.get(questionId)
    if (!Number.isFinite(value) || !question?.options.some((option) => option.value === value)) {
      throw new Error(`Invalid safety answer for question "${questionId}"`)
    }
  }

  // Standard means no configured rule matched, never that the person is safe.
  let outcome: SafetyOutcome = { level: 'standard', message: definition.safety.disclaimer, resources: [] }
  const priority = { standard: 0, elevated: 1, urgent: 2 }
  for (const rule of definition.safety.answerRules ?? []) {
    const question = questions.get(rule.questionId)
    if (!question || rule.values.length === 0 || rule.values.some((value) => !Number.isFinite(value) || !question.options.some((option) => option.value === value))) {
      throw new Error(`Invalid safety rule for question "${rule.questionId}"`)
    }
    // Partial progress is valid. An unanswered item must never match by coercion.
    if (Object.hasOwn(answers, rule.questionId) && rule.values.includes(answers[rule.questionId]) && priority[rule.outcome.level] > priority[outcome.level]) {
      outcome = rule.outcome
    }
  }
  return outcome
}

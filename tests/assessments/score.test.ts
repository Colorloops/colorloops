import { describe, expect, it } from 'vitest'

import { scoreAssessment } from '@/lib/assessments/score'
import type { AssessmentDefinition } from '@/lib/assessments/types'

const bandedDefinition: AssessmentDefinition = {
  slug: 'sample',
  kind: 'exploration',
  risk: 'low',
  title: 'Sample',
  description: 'Sample assessment',
  questions: [
    {
      id: 'q1',
      prompt: 'Prompt one',
      options: [
        { label: 'A', value: 0 },
        { label: 'B', value: 1 },
      ],
    },
    {
      id: 'q2',
      prompt: 'Prompt two',
      options: [
        { label: 'A', value: 0 },
        { label: 'B', value: 2 },
      ],
    },
  ],
  scoring: {
    mode: 'bands',
    bands: [
      { min: 0, max: 1, resultId: 'low' },
      { min: 2, max: 3, resultId: 'high' },
    ],
  },
  results: {
    low: { title: 'Low', summary: 'Low result' },
    high: { title: 'High', summary: 'High result' },
  },
  source: { label: 'Colorloops original' },
  safety: { disclaimer: '仅供自我探索' },
  share: { title: 'Sample', description: 'Sample assessment' },
}

describe('scoreAssessment', () => {
  it('sums selected option values and returns the matching band result', () => {
    expect(scoreAssessment(bandedDefinition, { q1: 1, q2: 2 })).toEqual({
      total: 3,
      resultId: 'high',
      band: 'high',
    })
  })

  it('applies reverse scoring within a question option range', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      questions: [
        {
          id: 'q1',
          prompt: 'Reverse keyed prompt',
          reverse: true,
          options: [
            { label: 'Never', value: 0 },
            { label: 'Sometimes', value: 1 },
            { label: 'Often', value: 2 },
            { label: 'Always', value: 3 },
          ],
        },
      ],
      scoring: {
        mode: 'bands',
        bands: [
          { min: 0, max: 1, resultId: 'low' },
          { min: 2, max: 3, resultId: 'high' },
        ],
      },
    }

    expect(scoreAssessment(definition, { q1: 0 }).total).toBe(3)
    expect(scoreAssessment(definition, { q1: 3 }).total).toBe(0)
  })

  it('reverses non-uniform option values by option order', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      questions: [
        {
          id: 'q1',
          prompt: 'Reverse keyed non-uniform prompt',
          reverse: true,
          options: [
            { label: 'Low', value: 0 },
            { label: 'Middle', value: 2 },
            { label: 'High', value: 10 },
          ],
        },
      ],
      scoring: {
        mode: 'bands',
        bands: [
          { min: 0, max: 2, resultId: 'low' },
          { min: 3, max: 10, resultId: 'high' },
        ],
      },
    }

    expect(scoreAssessment(definition, { q1: 0 }).total).toBe(10)
    expect(scoreAssessment(definition, { q1: 2 }).total).toBe(2)
    expect(scoreAssessment(definition, { q1: 10 }).total).toBe(0)
  })

  it('returns per-dimension totals and the winning dimension result', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      questions: [
        {
          id: 'q1',
          prompt: 'Choose a response',
          options: [
            { label: 'Quiet', value: 0, dimensions: { quiet: 2 } },
            { label: 'Social', value: 1, dimensions: { social: 2 } },
          ],
        },
        {
          id: 'q2',
          prompt: 'Choose another response',
          options: [
            { label: 'Reflect', value: 0, dimensions: { quiet: 1 } },
            { label: 'Connect', value: 1, dimensions: { social: 1 } },
          ],
        },
      ],
      scoring: {
        mode: 'dimensions',
        dimensions: [
          { id: 'quiet', resultId: 'quiet-result' },
          { id: 'social', resultId: 'social-result' },
        ],
      },
      results: {
        'quiet-result': { title: 'Quiet', summary: 'Quiet result' },
        'social-result': { title: 'Social', summary: 'Social result' },
      },
    }

    expect(scoreAssessment(definition, { q1: 1, q2: 1 })).toEqual({
      total: 3,
      resultId: 'social-result',
      dimensions: { quiet: 0, social: 3 },
    })
  })

  it('uses definition order as the deterministic dimension tie breaker', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      questions: [
        {
          id: 'q1',
          prompt: 'Choose a response',
          options: [{ label: 'Balanced', value: 0, dimensions: { first: 1, second: 1 } }],
        },
      ],
      scoring: {
        mode: 'dimensions',
        dimensions: [
          { id: 'first', resultId: 'first-result' },
          { id: 'second', resultId: 'second-result' },
        ],
      },
      results: {
        'first-result': { title: 'First', summary: 'First result' },
        'second-result': { title: 'Second', summary: 'Second result' },
      },
    }

    expect(scoreAssessment(definition, { q1: 0 }).resultId).toBe('first-result')
  })

  it('rejects a missing answer', () => {
    expect(() => scoreAssessment(bandedDefinition, { q1: 1 })).toThrow(
      'Missing answer for question "q2"',
    )
  })

  it('rejects an answer that is not one of the question options', () => {
    expect(() => scoreAssessment(bandedDefinition, { q1: 7, q2: 0 })).toThrow(
      'Invalid answer for question "q1"',
    )
  })

  it('rejects duplicate question ids', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      questions: [bandedDefinition.questions[0], bandedDefinition.questions[0]],
    }

    expect(() => scoreAssessment(definition, { q1: 1 })).toThrow(
      'Duplicate question id "q1"',
    )
  })

  it('rejects overlapping inclusive score bands', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      scoring: {
        mode: 'bands',
        bands: [
          { min: 0, max: 2, resultId: 'low' },
          { min: 2, max: 3, resultId: 'high' },
        ],
      },
    }

    expect(() => scoreAssessment(definition, { q1: 1, q2: 2 })).toThrow(
      'Score bands overlap',
    )
  })

  it('rejects scoring rules that reference an unknown result', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      scoring: {
        mode: 'bands',
        bands: [{ min: 0, max: 3, resultId: 'missing' }],
      },
    }

    expect(() => scoreAssessment(definition, { q1: 1, q2: 2 })).toThrow(
      'Unknown result id "missing"',
    )
  })

  it('rejects a total that is not covered by a score band', () => {
    const definition: AssessmentDefinition = {
      ...bandedDefinition,
      scoring: {
        mode: 'bands',
        bands: [{ min: 0, max: 0, resultId: 'low' }],
      },
    }

    expect(() => scoreAssessment(definition, { q1: 1, q2: 2 })).toThrow(
      'No score band covers total 3',
    )
  })
})

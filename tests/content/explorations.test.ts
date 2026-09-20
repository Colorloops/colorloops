import { assessmentRegistry } from '@/lib/assessments/registry'
import { scoreAssessment } from '@/lib/assessments/score'
import { getStaticAssessmentParams } from '@/app/tests/[slug]/assessment-params'
import type { AssessmentAnswers } from '@/lib/assessments/types'

const explorations = assessmentRegistry.filter((entry) => entry.kind === 'exploration')
const slugs = ['social-battery', 'mood-weather', 'inner-rhythm', 'work-battery', 'love-self', 'intimacy-distance', 'emotional-recovery', 'life-occupation', 'city-animal', 'relationship-strategy']
const topicCategories = ['情绪状态', '人格探索', '亲密关系', '压力与职场', '成长与选择']

it('publishes all ten original explorations through the catalog and direct-link registry', () => {
  expect(explorations).toHaveLength(10)
  expect(explorations.map((entry) => entry.slug).sort()).toEqual([...slugs].sort())
  expect(new Set(explorations.map((entry) => entry.slug)).size).toBe(10)
  expect(getStaticAssessmentParams()).toEqual(expect.arrayContaining(slugs.map((slug) => ({ slug }))))
  for (const entry of explorations) {
    expect(entry.release).toBe('released')
    expect(entry.risk).toBe('low')
    expect(entry.source.label).toBe('Colorloops original')
    expect(entry.questions.length).toBeGreaterThanOrEqual(8)
    expect(Object.keys(entry.results).length).toBeGreaterThanOrEqual(3)
    expect(entry.safety.disclaimer).toContain('不是诊断')
    expect(entry.safety.limitations?.join('')).toContain('未经心理测量学验证')
    expect(entry.share.description).toContain('不含姓名、答案或分数')
  }
})

it('maps every exploration into one of the five catalog topics and covers every topic', () => {
  expect(new Set(explorations.map((entry) => entry.category))).toEqual(new Set(topicCategories))
  for (const entry of explorations) expect(topicCategories).toContain(entry.category)
})

it('keeps selfhood and boundaries at the center of the romantic-relationship exploration', () => {
  const entry = explorations.find((assessment) => assessment.slug === 'love-self')!
  expect(entry.title).toBe('恋爱时，你还剩多少自己？')
  expect(entry.category).toBe('亲密关系')
  expect(`${entry.description} ${entry.questions.map((question) => question.prompt).join(' ')}`).toMatch(/恋爱|伴侣/)
  expect(entry.questions.map((question) => question.prompt).join(' ')).toMatch(/边界|意愿|节奏|朋友/)
  expect(entry.safety.recallPeriod).toContain('基本安全、彼此尊重')
  expect(entry.safety.recallPeriod).toContain('可以跳过')
})

it('asks how much one chosen concern occupies life without turning the result into a diagnosis', () => {
  const entry = explorations.find((assessment) => assessment.slug === 'life-occupation')!
  expect(entry.title).toBe('这件事，正在占据你多少生活？')
  expect(entry.description).toContain('选定一件')
  expect(entry.questions.every((question) => question.prompt.includes('这件事'))).toBe(true)
  expect(entry.questions.filter((question) => question.reverse)).toHaveLength(4)
  expect(entry.safety.disclaimer).toContain('不是诊断')
  expect(entry.safety.recallPeriod).toContain('同一件')
})

it('provides unique question IDs and complete finite options for every question', () => {
  const questions = explorations.flatMap((entry) => entry.questions)
  expect(questions.length).toBeGreaterThanOrEqual(80)
  expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)
  expect(new Set(questions.map((question) => question.prompt)).size).toBe(questions.length)
  for (const question of questions) {
    expect(question.prompt.trim().length).toBeGreaterThan(5)
    expect(question.options.length).toBeGreaterThanOrEqual(3)
    expect(new Set(question.options.map((option) => option.value)).size).toBe(question.options.length)
    expect(new Set(question.options.map((option) => option.label)).size).toBe(question.options.length)
    for (const option of question.options) {
      expect(Number.isFinite(option.value)).toBe(true)
      expect(option.label.trim()).not.toBe('')
    }
  }
})

it('covers every reachable band total exactly once, including reverse-keyed extremes', () => {
  const entries = explorations.filter((entry) => entry.scoring.mode === 'bands')
  expect(entries).toHaveLength(7)
  for (const entry of entries) {
    if (entry.scoring.mode !== 'bands') throw new Error('Expected bands')
    expect(entry.questions.filter((question) => question.reverse)).toHaveLength(4)
    let reachable = new Map<number, AssessmentAnswers>([[0, {}]])
    for (const question of entry.questions) {
      const next = new Map<number, AssessmentAnswers>()
      for (const [total, answers] of reachable) {
        question.options.forEach((option, index) => {
          const points = question.reverse ? question.options[question.options.length - 1 - index].value : option.value
          next.set(total + points, { ...answers, [question.id]: option.value })
        })
      }
      reachable = next
    }
    expect([...reachable.keys()].sort((a, b) => a - b)).toEqual(Array.from({ length: 25 }, (_, index) => index))
    const reachedResults = new Set<string>()
    for (const [total, answers] of reachable) {
      const bands = entry.scoring.bands.filter((band) => total >= band.min && total <= band.max)
      expect(bands).toHaveLength(1)
      const result = scoreAssessment(entry, answers)
      expect(result).toEqual({ total, resultId: bands[0].resultId, band: bands[0].id ?? bands[0].resultId })
      expect(entry.results[result.resultId]).toBeDefined()
      reachedResults.add(result.resultId)
    }
    expect([...reachedResults].sort()).toEqual(Object.keys(entry.results).sort())
  }
})

it('gives each original preference dimension equal opportunity and a reachable result', () => {
  const entries = explorations.filter((entry) => entry.scoring.mode === 'dimensions')
  expect(entries).toHaveLength(3)
  const allDimensionIds: string[] = []
  for (const entry of entries) {
    if (entry.scoring.mode !== 'dimensions') throw new Error('Expected dimensions')
    const dimensions = entry.scoring.dimensions
    const ids = dimensions.map((dimension) => dimension.id)
    allDimensionIds.push(...ids)
    expect(new Set(ids).size).toBe(3)
    expect(dimensions.map((dimension) => dimension.resultId).sort()).toEqual(Object.keys(entry.results).sort())
    for (const question of entry.questions) {
      expect(question.reverse).not.toBe(true)
      expect(question.options).toHaveLength(3)
      for (const option of question.options) {
        expect(Object.keys(option.dimensions ?? {})).toHaveLength(1)
        expect(Object.values(option.dimensions ?? {})).toEqual([1])
        expect(ids).toContain(Object.keys(option.dimensions ?? {})[0])
      }
      expect(question.options.flatMap((option) => Object.keys(option.dimensions ?? {})).sort()).toEqual([...ids].sort())
    }
    for (const dimension of dimensions) {
      const answers = Object.fromEntries(entry.questions.map((question) => [question.id, question.options.find((option) => option.dimensions?.[dimension.id] === 1)!.value]))
      expect(scoreAssessment(entry, answers)).toEqual({ total: 8, resultId: dimension.resultId, dimensions: Object.fromEntries(ids.map((id) => [id, id === dimension.id ? 8 : 0])) })
    }
  }
  expect(new Set(allDimensionIds).size).toBe(allDimensionIds.length)
})

it('scores independently checked social-battery extremes and midpoint', () => {
  const entry = explorations.find((entry) => entry.slug === 'social-battery')!
  const answer = (values: number[]) => Object.fromEntries(values.map((value, index) => [`social-battery-q${index + 1}`, value]))
  expect(scoreAssessment(entry, answer([0, 3, 0, 3, 0, 3, 0, 3]))).toEqual({ total: 0, resultId: 'quiet-charge', band: 'quiet-charge' })
  expect(scoreAssessment(entry, answer([3, 0, 3, 0, 3, 0, 3, 0]))).toEqual({ total: 24, resultId: 'connection-charge', band: 'connection-charge' })
  expect(scoreAssessment(entry, answer([1, 1, 1, 1, 1, 1, 1, 1]))).toEqual({ total: 12, resultId: 'selective-charge', band: 'selective-charge' })
})

it('resolves equal preference scores deterministically with the disclosed editorial order', () => {
  for (const entry of explorations) {
    if (entry.scoring.mode !== 'dimensions') continue
    const [first, second, third] = entry.scoring.dimensions
    const selected = [first, second, third, first, second, third, first, second]
    const answers = Object.fromEntries(entry.questions.map((question, index) => [question.id, question.options.find((option) => option.dimensions?.[selected[index].id] === 1)!.value]))
    expect(scoreAssessment(entry, answers)).toEqual({ total: 8, resultId: first.resultId, dimensions: { [first.id]: 3, [second.id]: 3, [third.id]: 2 } })
    expect(entry.safety.limitations?.join('')).toContain('同分')
  }
})

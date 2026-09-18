import type {
  AssessmentAnswers,
  AssessmentDefinition,
  AssessmentOption,
  AssessmentQuestion,
  AssessmentResult,
} from './types'

function assertResultExists(definition: AssessmentDefinition, resultId: string): void {
  if (!Object.hasOwn(definition.results, resultId)) {
    throw new Error(`Unknown result id "${resultId}"`)
  }
}

function assertQuestionsAreValid(questions: readonly AssessmentQuestion[]): void {
  const questionIds = new Set<string>()

  for (const question of questions) {
    if (questionIds.has(question.id)) {
      throw new Error(`Duplicate question id "${question.id}"`)
    }
    questionIds.add(question.id)

    if (question.options.length === 0) {
      throw new Error(`Question "${question.id}" has no options`)
    }

    const optionValues = new Set<number>()
    for (const option of question.options) {
      if (!Number.isFinite(option.value)) {
        throw new Error(`Question "${question.id}" has a non-finite option value`)
      }
      if (optionValues.has(option.value)) {
        throw new Error(`Question "${question.id}" has duplicate option value ${option.value}`)
      }
      optionValues.add(option.value)
    }
  }
}

function selectedOptions(
  definition: AssessmentDefinition,
  answers: AssessmentAnswers,
): Array<{ question: AssessmentQuestion; option: AssessmentOption }> {
  const questionIds = new Set(definition.questions.map((question) => question.id))
  for (const answerId of Object.keys(answers)) {
    if (!questionIds.has(answerId)) {
      throw new Error(`Unknown answer id "${answerId}"`)
    }
  }

  return definition.questions.map((question) => {
    if (!Object.hasOwn(answers, question.id)) {
      throw new Error(`Missing answer for question "${question.id}"`)
    }

    const answer = answers[question.id]
    if (!Number.isFinite(answer)) {
      throw new Error(`Invalid answer for question "${question.id}"`)
    }

    const option = question.options.find((candidate) => candidate.value === answer)
    if (!option) {
      throw new Error(`Invalid answer for question "${question.id}"`)
    }

    return { question, option }
  })
}

function numericScore(question: AssessmentQuestion, option: AssessmentOption): number {
  if (!question.reverse) {
    return option.value
  }

  const optionValues = question.options.map((candidate) => candidate.value)
  return Math.min(...optionValues) + Math.max(...optionValues) - option.value
}

function scoreBands(
  definition: AssessmentDefinition,
  selections: ReturnType<typeof selectedOptions>,
): AssessmentResult {
  if (definition.scoring.mode !== 'bands') {
    throw new Error('Expected band scoring')
  }

  if (definition.scoring.bands.length === 0) {
    throw new Error('Band scoring requires at least one score band')
  }

  const bands = [...definition.scoring.bands].sort((left, right) => left.min - right.min)
  for (const [index, band] of bands.entries()) {
    if (!Number.isFinite(band.min) || !Number.isFinite(band.max) || band.min > band.max) {
      throw new Error(`Invalid score band for result "${band.resultId}"`)
    }
    assertResultExists(definition, band.resultId)

    const previousBand = bands[index - 1]
    if (previousBand && band.min <= previousBand.max) {
      throw new Error('Score bands overlap')
    }
  }

  const total = selections.reduce(
    (sum, { question, option }) => sum + numericScore(question, option),
    0,
  )
  const band = bands.find((candidate) => total >= candidate.min && total <= candidate.max)
  if (!band) {
    throw new Error(`No score band covers total ${total}`)
  }

  return {
    total,
    resultId: band.resultId,
    band: band.id ?? band.resultId,
  }
}

function scoreDimensions(
  definition: AssessmentDefinition,
  selections: ReturnType<typeof selectedOptions>,
): AssessmentResult {
  if (definition.scoring.mode !== 'dimensions') {
    throw new Error('Expected dimension scoring')
  }

  if (definition.scoring.dimensions.length === 0) {
    throw new Error('Dimension scoring requires at least one dimension')
  }

  const dimensions: Record<string, number> = {}
  for (const dimension of definition.scoring.dimensions) {
    if (Object.hasOwn(dimensions, dimension.id)) {
      throw new Error(`Duplicate dimension id "${dimension.id}"`)
    }
    assertResultExists(definition, dimension.resultId)
    dimensions[dimension.id] = 0
  }

  for (const { question, option } of selections) {
    if (option.dimensions) {
      if (question.reverse) {
        throw new Error(`Question "${question.id}" cannot reverse dimension weights`)
      }

      for (const [dimensionId, value] of Object.entries(option.dimensions)) {
        if (!Object.hasOwn(dimensions, dimensionId)) {
          throw new Error(`Unknown dimension id "${dimensionId}"`)
        }
        if (!Number.isFinite(value)) {
          throw new Error(`Invalid dimension score for "${dimensionId}"`)
        }
        dimensions[dimensionId] += value
      }
      continue
    }

    if (!question.dimension || !Object.hasOwn(dimensions, question.dimension)) {
      throw new Error(`Question "${question.id}" has no valid dimension`)
    }
    dimensions[question.dimension] += numericScore(question, option)
  }

  const winningDimension = definition.scoring.dimensions.reduce((winner, candidate) =>
    dimensions[candidate.id] > dimensions[winner.id] ? candidate : winner,
  )
  const total = Object.values(dimensions).reduce((sum, value) => sum + value, 0)

  return {
    total,
    resultId: winningDimension.resultId,
    dimensions,
  }
}

export function scoreAssessment(
  definition: AssessmentDefinition,
  answers: AssessmentAnswers,
): AssessmentResult {
  assertQuestionsAreValid(definition.questions)
  const selections = selectedOptions(definition, answers)

  return definition.scoring.mode === 'bands'
    ? scoreBands(definition, selections)
    : scoreDimensions(definition, selections)
}

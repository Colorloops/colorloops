export type AssessmentKind = 'professional' | 'exploration'
export type AssessmentRisk = 'low' | 'elevated' | 'high'
export type AssessmentRelease = 'released' | 'blocked'
export type AssessmentCategory = '情绪状态' | '人格探索' | '亲密关系' | '压力与职场' | '成长与选择'

export type AssessmentAnswers = Readonly<Record<string, number>>

export interface AssessmentOption {
  label: string
  value: number
  dimensions?: Readonly<Record<string, number>>
}

export interface AssessmentQuestion {
  id: string
  prompt: string
  description?: string
  options: readonly AssessmentOption[]
  dimension?: string
  reverse?: boolean
}

export interface AssessmentBand {
  min: number
  max: number
  resultId: string
  id?: string
}

export interface AssessmentDimension {
  id: string
  resultId: string
  label?: string
}

export type AssessmentScoring =
  | {
      mode: 'bands'
      bands: readonly AssessmentBand[]
    }
  | {
      mode: 'dimensions'
      dimensions: readonly AssessmentDimension[]
    }

export interface AssessmentResultContent {
  title: string
  summary: string
  description?: string
  recommendations?: readonly string[]
}

export interface AssessmentSource {
  label: string
  url?: string
  citation?: string
}

export interface AssessmentSafety {
  disclaimer: string
  audience?: string
  recallPeriod?: string
  limitations?: readonly string[]
  /** Reviewed rules from a cleared definition; values refer to raw answer options. */
  answerRules?: readonly AssessmentSafetyRule[]
}

export interface SafetyResource {
  label: string
  href: string
}

export interface SafetyOutcome {
  level: 'standard' | 'elevated' | 'urgent'
  message: string
  resources: readonly SafetyResource[]
}

export interface AssessmentSafetyRule {
  questionId: string
  values: readonly number[]
  outcome: SafetyOutcome & { level: 'elevated' | 'urgent' }
}

export interface AssessmentShare {
  title: string
  description: string
  image?: string
}

interface AssessmentDefinitionBase {
  slug: string
  title: string
  description: string
  category?: AssessmentCategory
  estimatedMinutes?: number
  questions: readonly AssessmentQuestion[]
  scoring: AssessmentScoring
  results: Readonly<Record<string, AssessmentResultContent>>
  source: AssessmentSource
  safety: AssessmentSafety
  share: AssessmentShare
  release?: AssessmentRelease
}

export interface ExplorationAssessmentDefinition extends AssessmentDefinitionBase {
  kind: 'exploration'
  risk: 'low'
}

export interface ProfessionalAssessmentDefinition extends AssessmentDefinitionBase {
  kind: 'professional'
  risk: AssessmentRisk
}

export type AssessmentDefinition =
  | ExplorationAssessmentDefinition
  | ProfessionalAssessmentDefinition

export interface AssessmentResult {
  total: number
  resultId: string
  band?: string
  dimensions?: Record<string, number>
}

export interface AssessmentProgressState {
  answers: AssessmentAnswers
}

export interface StoredAssessmentProgress extends AssessmentProgressState {
  version: 1
  slug: string
  updatedAt: string
}

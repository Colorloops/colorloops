import type {
  AssessmentProgressState,
  StoredAssessmentProgress,
} from './types'

const STORAGE_VERSION = 1 as const
const STORAGE_PREFIX = 'colorloops.assessment.'

function storageKey(slug: string): string {
  return `${STORAGE_PREFIX}${slug}`
}

function browserStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    return window.localStorage
  } catch {
    return null
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasValidAnswers(value: unknown): value is Record<string, number> {
  return (
    isRecord(value) &&
    Object.values(value).every(
      (answer) => typeof answer === 'number' && Number.isFinite(answer),
    )
  )
}

function isCanonicalIsoTimestamp(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false
  }

  const timestamp = Date.parse(value)
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString() === value
}

function isStoredProgress(value: unknown, slug: string): value is StoredAssessmentProgress {
  return (
    isRecord(value) &&
    value.version === STORAGE_VERSION &&
    value.slug === slug &&
    hasValidAnswers(value.answers) &&
    isCanonicalIsoTimestamp(value.updatedAt)
  )
}

export function saveLocalProgress(slug: string, state: AssessmentProgressState): boolean {
  const storage = browserStorage()
  if (!storage || !hasValidAnswers(state.answers)) {
    return false
  }

  const progress: StoredAssessmentProgress = {
    version: STORAGE_VERSION,
    slug,
    answers: { ...state.answers },
    updatedAt: new Date().toISOString(),
  }

  try {
    storage.setItem(storageKey(slug), JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function loadLocalProgress(slug: string): StoredAssessmentProgress | null {
  const storage = browserStorage()
  if (!storage) {
    return null
  }

  try {
    const serialized = storage.getItem(storageKey(slug))
    if (serialized === null) {
      return null
    }

    const parsed: unknown = JSON.parse(serialized)
    return isStoredProgress(parsed, slug) ? parsed : null
  } catch {
    return null
  }
}

export function clearLocalProgress(slug: string): boolean {
  const storage = browserStorage()
  if (!storage) {
    return false
  }

  try {
    storage.removeItem(storageKey(slug))
    return true
  } catch {
    return false
  }
}

// Also removes records for assessments that are no longer in the public registry.
export function clearAllLocalProgress(): boolean {
  const storage = browserStorage()
  if (!storage) return false
  try {
    const keys = Array.from({ length: storage.length }, (_, index) => storage.key(index))
    for (const key of keys) {
      if (key?.startsWith(STORAGE_PREFIX)) storage.removeItem(key)
    }
    return true
  } catch {
    return false
  }
}

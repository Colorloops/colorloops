import { useId } from 'react'
import type { SafetyOutcome } from '@/lib/assessments/types'

export function SafetyNotice({ outcome }: { outcome: SafetyOutcome }) {
  const titleId = useId()
  if (outcome.level === 'standard') return null

  const urgent = outcome.level === 'urgent'
  return <section className="assessment-boundary" role={urgent ? 'alert' : 'status'} aria-atomic="true" aria-labelledby={titleId}>
    <h2 id={titleId}>{urgent ? '请优先关注此刻的安全' : '给自己一些支持'}</h2>
    <p>{outcome.message}</p>
    {outcome.resources.length > 0 && <ul>{outcome.resources.map((resource) => <li key={`${resource.label}-${resource.href}`}><a className="text-link" href={resource.href}>{resource.label}</a></li>)}</ul>}
  </section>
}

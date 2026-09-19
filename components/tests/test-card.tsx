'use client'

import Link from 'next/link'
import type { AssessmentDefinition } from '@/lib/assessments/types'
import { useLocalAnswers } from './local-progress'

export function TestCard({ assessment }: { assessment: AssessmentDefinition }) {
  const count = Object.keys(useLocalAnswers(assessment)).length
  return (
    <article className={`test-card test-card-${assessment.kind}`}>
      <p className="section-kicker">{assessment.kind === 'exploration' ? '彩绪探索' : '专业自测'}</p>
      <h2><Link href={`/tests/${assessment.slug}`}>{assessment.title}<span aria-hidden="true"> ↗</span></Link></h2>
      <p>{assessment.description}</p>
      <div className="test-card-meta"><span>{assessment.questions.length} 题{assessment.estimatedMinutes ? ` · 约 ${assessment.estimatedMinutes} 分钟` : ''}</span><span>{assessment.kind === 'exploration' ? '自我探索，非科学量表' : '筛查参考，不能用于诊断'}</span></div>
      {count > 0 && <p className="test-local-note">本机已答 {count} / {assessment.questions.length} 题</p>}
    </article>
  )
}

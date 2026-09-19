import type { AssessmentDefinition } from '@/lib/assessments/types'
import { exploration } from './assessment'

// Synthetic software fixture only: no official instrument, clinical cutoff or item text.
export const safetyAssessment: AssessmentDefinition = {
  ...exploration,
  slug: 'synthetic-safety',
  title: '安全提示软件测试',
  kind: 'professional',
  risk: 'high',
  safety: {
    disclaimer: '测试提示不是安全结论。',
    answerRules: [
      { questionId: 'q2', values: [1], outcome: { level: 'elevated', message: '合成关注提示', resources: [{ label: '查看支持说明', href: '/support' }] } },
      { questionId: 'q1', values: [1], outcome: { level: 'urgent', message: '合成紧急提示', resources: [{ label: '查看紧急支持说明', href: '/urgent-support' }] } },
    ],
  },
}

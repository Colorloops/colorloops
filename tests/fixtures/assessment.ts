import type { AssessmentDefinition } from '@/lib/assessments/types'

export const exploration: AssessmentDefinition = {
  slug: 'sample-exploration', title: '心绪观察练习', description: '观察自己的节奏',
  kind: 'exploration', risk: 'low', release: 'released', estimatedMinutes: 2,
  questions: [
    { id: 'q1', prompt: '今天想放慢一点吗？', options: [{ label: '有时', value: 0 }, { label: '经常', value: 1 }] },
    { id: 'q2', prompt: '今天想留一点空间吗？', options: [{ label: '有时', value: 0 }, { label: '经常', value: 1 }] },
  ],
  scoring: { mode: 'bands', bands: [{ min: 0, max: 2, resultId: 'gentle' }] },
  results: { gentle: { title: '给自己一点空间', summary: '试着按自己的节奏生活。', recommendations: ['留几分钟休息。'] } },
  source: { label: '彩绪原创' }, safety: { disclaimer: '仅供自我探索，不是诊断。' },
  share: { title: '心绪观察练习', description: '给自己一点观察的时间。' },
}

// Synthetic software fixture only; not a clinical instrument or validated scoring model.
export const syntheticProfessional: AssessmentDefinition = {
  ...exploration, slug: 'sample-professional', title: '合成专业测评（仅供软件测试）', kind: 'professional', risk: 'elevated',
  description: '用于验证专业测评界面的合成数据。',
  source: { label: '合成软件测试夹具' },
  safety: { disclaimer: '仅供软件测试，不是临床量表，不提供健康结论。' },
  share: { title: '合成专业测评（仅供软件测试）', description: '仅供软件测试的合成数据。' },
}

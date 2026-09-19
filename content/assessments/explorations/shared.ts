import type { AssessmentOption, AssessmentSafety } from '@/lib/assessments/types'

export const frequencyOptions: readonly AssessmentOption[] = [
  { label: '几乎没有', value: 0 },
  { label: '偶尔如此', value: 1 },
  { label: '经常如此', value: 2 },
  { label: '大多如此', value: 3 },
]

export const originalSource = { label: 'Colorloops original' } as const

const commonLimitations = [
  '题目与结果未经心理测量学验证，不用于临床筛查、能力评判、求职或关系决策。',
  '体验会随环境、资源与时间改变；若困扰持续影响生活，可以联系可信赖的人或专业支持。',
] as const

export const explorationSafety: AssessmentSafety = {
  disclaimer: '这是 Colorloops 原创自我探索，不是诊断，也不能替代专业评估。结果只描述这次作答，不定义你。',
  audience: '希望观察日常体验的成年人；可随时退出，不必回答让你不舒服的问题。',
  recallPeriod: '请按最近两周的实际体验作答；没有相应经历时，可暂时跳过整个探索。',
  limitations: [
    ...commonLimitations,
    '分段是为阅读方便设置的编辑规则，没有常模、排名或医学阈值。相邻分数不代表真实差异。',
  ],
}

export const preferenceSafety: AssessmentSafety = {
  ...explorationSafety,
  recallPeriod: '想想最近一个月，选择每个场景中更接近自己的做法；没有完全符合的选项时，选择相对接近的一项。',
  limitations: [
    ...commonLimitations,
    '每题各偏好都有一次得分机会，每次选择计 1 分。总分最高的偏好用于展示，不代表固定人格。',
    '同分时按介绍中列出的偏好顺序展示第一项；这是固定的编辑顺序，不代表该偏好更准确。同分也可能说明你有多种做法。',
  ],
}

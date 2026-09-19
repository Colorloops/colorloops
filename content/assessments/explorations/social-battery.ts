import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: current energy available for chosen social contact, not extraversion.
// Odd items describe approach capacity; even items describe a need for quiet and reverse.
export const socialBattery: ExplorationAssessmentDefinition = {
  slug: 'social-battery', title: '社交电量', kind: 'exploration', risk: 'low', release: 'released',
  description: '最近的你，更想见面还是留白？用 8 个日常片段看看社交安排与精力是否合拍。',
  category: '社交与独处', estimatedMinutes: 2,
  questions: [
    { id: 'social-battery-q1', prompt: '忙完一天后，我还有余力和喜欢的人聊一会儿。', options },
    { id: 'social-battery-q2', prompt: '收到聚会邀请时，我先想到的是想安静待着。', options, reverse: true },
    { id: 'social-battery-q3', prompt: '和熟悉的人见面后，我觉得精神舒展开了一些。', options },
    { id: 'social-battery-q4', prompt: '连续与人相处后，我需要较长的独处时间恢复。', options, reverse: true },
    { id: 'social-battery-q5', prompt: '安排周末时，我愿意主动留一个与人见面的时段。', options },
    { id: 'social-battery-q6', prompt: '即使是轻松的聊天，最近也会让我感到费力。', options, reverse: true },
    { id: 'social-battery-q7', prompt: '遇到想分享的小事，我有精力开启一段对话。', options },
    { id: 'social-battery-q8', prompt: '聚会中途，我会盼着早点回到自己的空间。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'quiet-charge' },
    { min: 8, max: 15, resultId: 'selective-charge' },
    { min: 16, max: 24, resultId: 'connection-charge' },
  ] },
  results: {
    'quiet-charge': { title: '静静充电中', summary: '最近的你可能更需要安静和可掌控的空间。减少社交并不说明你不在乎别人。', description: '先看看是日程太满、场合不合适，还是单纯想独处；这几种情况需要的照顾并不一样。', recommendations: ['给一次见面设定轻松的结束时间。', '用一句“最近想缓一缓，改天再约”表达边界。'] },
    'selective-charge': { title: '挑着连接', summary: '你似乎既需要相处，也需要留白。比起见多少人，相处对象与节奏可能更影响你的电量。', description: '这不是“社交表现一般”，而是邀请你找出哪些连接舒服、哪些安排太密。', recommendations: ['记下最近一次让你轻松的相处方式。', '两次社交之间留一段不必回应任何人的时间。'] },
    'connection-charge': { title: '连接有余量', summary: '最近你似乎有较多精力主动连接别人，喜欢的相处也可能给你带来活力。', description: '有余力不等于必须接下所有邀请；身体累了或不想去时，仍然可以改变安排。', recommendations: ['把一份社交精力留给真正想见的人。', '结束一场相处后，确认自己是充实还是透支。'] },
  },
  source: originalSource, safety: explorationSafety,
  share: { title: '我的社交电量观察', description: '分享一次社交与独处的观察；匿名卡片不含姓名、答案或分数。' },
}

import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: available work/study energy with recovery, not burnout diagnosis or productivity.
// Even items reverse interruptions/overextension; job conditions are not personal defects.
export const workBattery: ExplorationAssessmentDefinition = {
  slug: 'work-battery', title: '工作电量', kind: 'exploration', risk: 'low', release: 'released',
  description: '工作或学习时，你的精力够用吗？看看任务消耗、休息和下班后的余量。',
  category: '压力与职场', estimatedMinutes: 2,
  questions: [
    { id: 'work-battery-q1', prompt: '开始当天主要任务时，我有够用的精力。', options },
    { id: 'work-battery-q2', prompt: '还没到计划休息的时间，我就觉得精力被用尽了。', options, reverse: true },
    { id: 'work-battery-q3', prompt: '休息一会儿之后，我能重新投入手头的工作或学习。', options },
    { id: 'work-battery-q4', prompt: '临时消息和插入任务，消耗了我大部分的注意力。', options, reverse: true },
    { id: 'work-battery-q5', prompt: '完成当天任务后，我还留有照顾生活的精力。', options },
    { id: 'work-battery-q6', prompt: '我需要牺牲原本的休息，才能勉强跟上任务。', options, reverse: true },
    { id: 'work-battery-q7', prompt: '面对今天的任务量，我觉得自己有余地调整节奏。', options },
    { id: 'work-battery-q8', prompt: '到了休息时间，未完成的事情仍让我无法松下来。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'protect-reserve' }, { min: 8, max: 15, resultId: 'adjust-load' }, { min: 16, max: 24, resultId: 'steady-supply' },
  ] },
  results: {
    'protect-reserve': { title: '先保留一点电', summary: '最近的任务与打断，可能已经挤占了恢复时间。电量不足不等于不努力，也可能与任务条件有关。', description: '这份探索不能判定职业倦怠。先从负荷与可用支持看起，不把改善全压在自律上。', recommendations: ['列出一件可以协商期限或范围的任务。', '在条件允许时，保护一个不接新任务的短休息。'] },
    'adjust-load': { title: '边用边调节', summary: '你似乎有一些够用的时段，也有被任务拖空的时候。精力变化可能值得和日程放在一起观察。', description: '可以把需要专注的任务、频繁的打断和恢复机会分别看清楚。', recommendations: ['把一项重要任务放在自己相对有精神的时段。', '与协作者确认一件任务的真正优先级。'] },
    'steady-supply': { title: '电量暂时够用', summary: '最近的任务与恢复可能较为合拍，你也能为工作之外的生活留下一些精力。', description: '这不是承接更多工作的义务；维持当前边界同样是合理选择。', recommendations: ['保留一个已经有效的收工习惯。', '接新任务前，先核对它会占用哪段休息。'] },
  },
  source: originalSource, safety: { ...explorationSafety, recallPeriod: '按最近两周的工作或学习体验作答；目前没有相应任务时，可暂时跳过。' },
  share: { title: '我的工作电量观察', description: '看看任务与精力的关系；匿名卡片不含姓名、答案或分数。' },
}

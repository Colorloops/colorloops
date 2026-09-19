import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: perceived discretionary space amid obligations, not time-management ability.
// Direct items capture usable choice; reverse items capture externally occupied time.
export const lifeOccupation: ExplorationAssessmentDefinition = {
  slug: 'life-occupation', title: '生活留白', kind: 'exploration', risk: 'low', release: 'released',
  description: '日程里装着许多事情，你自己还剩多少位置？看看最近能自由支配的生活空间。',
  category: '生活节奏', estimatedMinutes: 2,
  questions: [
    { id: 'life-occupation-q1', prompt: '一天里，我能找到一段由自己决定怎么使用的时间。', options },
    { id: 'life-occupation-q2', prompt: '计划中的空闲，很快就被别人的临时需要填满。', options, reverse: true },
    { id: 'life-occupation-q3', prompt: '遇到新安排时，我有实际余地选择接受或推迟。', options },
    { id: 'life-occupation-q4', prompt: '完成必须做的事后，我已没有空间做自己想做的事。', options, reverse: true },
    { id: 'life-occupation-q5', prompt: '我能为一件没有任务目标的小事留点时间。', options },
    { id: 'life-occupation-q6', prompt: '一整天的节奏，几乎都由消息、责任或他人的安排决定。', options, reverse: true },
    { id: 'life-occupation-q7', prompt: '当计划出现变化时，我有一些可调整的余地。', options },
    { id: 'life-occupation-q8', prompt: '即使只是短暂停下来，我也担心后面的事情会堆起来。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'small-opening' }, { min: 8, max: 15, resultId: 'protected-pocket' }, { min: 16, max: 24, resultId: 'room-for-choice' },
  ] },
  results: {
    'small-opening': { title: '先腾一小格', summary: '最近的日程可能被责任填得很满，属于自己的时间容易被挤走。这不一定是时间管理的问题。', description: '照护、经济和工作条件都会影响余地。能协商的部分很小，也值得被看见。', recommendations: ['找出一件可以与别人分担、简化或延后的事。', '先保护一个现实可行的小空档，不额外安排“提升自己”的任务。'] },
    'protected-pocket': { title: '留白需要守护', summary: '你似乎已经有一些自己的时间，但它有时仍会被临时安排占用。关键可能是保护它，而非填得更有效率。', description: '留白可以用于无所事事，不必每次都有明确产出。', recommendations: ['把一个自主时段像普通约定一样写进日程。', '对临时请求先确认时限，避免默认立刻处理。'] },
    'room-for-choice': { title: '生活有可选项', summary: '最近你似乎有一定空间调整日程，也能为兴趣、休息或临时变化留位置。', description: '这种余地可能来自资源和协作，不是个人优越性的证明，也无需全部用满。', recommendations: ['保留一段没有用途的空白时间。', '回顾是谁或什么条件帮助了你，维护这份支持。'] },
  },
  source: originalSource, safety: explorationSafety,
  share: { title: '我的生活留白观察', description: '看见日程中属于自己的空间；匿名卡片不含姓名、答案或分数。' },
}

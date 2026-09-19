import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { originalSource, preferenceSafety } from './shared'

// Original everyday coordination preferences: clarify (words), cooperate (shared action),
// pause (time/space). All three can be useful; this is not attachment typing or conflict advice
// for unsafe relationships. Options rotate and each dimension gets one vote opportunity/item.
export const relationshipStrategy: ExplorationAssessmentDefinition = {
  slug: 'relationship-strategy', title: '你的相处招式', kind: 'exploration', risk: 'low', release: 'released',
  description: '相处遇到小岔路时，你更常先说清楚、一起做点事，还是缓一缓？观察自己惯用的第一步。',
  category: '关系与沟通', estimatedMinutes: 3,
  questions: [
    { id: 'relationship-strategy-q1', prompt: '和熟人对周末安排有不同想法，你更想先？', options: [
      { label: '说出各自在意什么，再谈怎么安排', value: 0, dimensions: { relationClarify: 1 } },
      { label: '找一件都能接受的小事，先一起做起来', value: 1, dimensions: { relationCooperate: 1 } },
      { label: '各自想一会儿，约个时间再决定', value: 2, dimensions: { relationPause: 1 } },
    ] },
    { id: 'relationship-strategy-q2', prompt: '朋友看起来有点闷，但愿意与你相处，你通常更倾向？', options: [
      { label: '问问要不要一起散步或处理一件小事', value: 0, dimensions: { relationCooperate: 1 } },
      { label: '让对方先歇会儿，表示想聊时自己在', value: 1, dimensions: { relationPause: 1 } },
      { label: '询问对方现在需要怎样的陪伴', value: 2, dimensions: { relationClarify: 1 } },
    ] },
    { id: 'relationship-strategy-q3', prompt: '一次轻微误会让聊天有点别扭，你更想？', options: [
      { label: '先整理自己的想法，再约时间回来聊', value: 0, dimensions: { relationPause: 1 } },
      { label: '温和地确认双方刚才各自是什么意思', value: 1, dimensions: { relationClarify: 1 } },
      { label: '邀请一起完成一件轻松的小事，找回相处感', value: 2, dimensions: { relationCooperate: 1 } },
    ] },
    { id: 'relationship-strategy-q4', prompt: '两个人合做一件小事，进度不太一致时，你会先？', options: [
      { label: '把各自的期待和分工说清楚', value: 0, dimensions: { relationClarify: 1 } },
      { label: '选一个下一步，共同动手试一下', value: 1, dimensions: { relationCooperate: 1 } },
      { label: '暂停一下，分别看看哪里需要调整', value: 2, dimensions: { relationPause: 1 } },
    ] },
    { id: 'relationship-strategy-q5', prompt: '想恢复和一位老朋友的联系，你更愿意从什么开始？', options: [
      { label: '约一个彼此都喜欢的活动', value: 0, dimensions: { relationCooperate: 1 } },
      { label: '先发个轻松问候，给彼此回复的空间', value: 1, dimensions: { relationPause: 1 } },
      { label: '直接表达想念，问问对方最近怎么样', value: 2, dimensions: { relationClarify: 1 } },
    ] },
    { id: 'relationship-strategy-q6', prompt: '谈一个日常分歧时，双方开始有点着急，你更想先？', options: [
      { label: '约定短暂停顿和继续聊的时间', value: 0, dimensions: { relationPause: 1 } },
      { label: '放慢语速，确认各自真正想解决的是什么', value: 1, dimensions: { relationClarify: 1 } },
      { label: '找一个双方认可的小行动，先减少眼前的麻烦', value: 2, dimensions: { relationCooperate: 1 } },
    ] },
    { id: 'relationship-strategy-q7', prompt: '对方提出一个你还不确定的请求，你通常先？', options: [
      { label: '问清楚具体需要，再表达自己的限制', value: 0, dimensions: { relationClarify: 1 } },
      { label: '提出一个自己能配合的小范围试法', value: 1, dimensions: { relationCooperate: 1 } },
      { label: '说明需要考虑，约好回复时间', value: 2, dimensions: { relationPause: 1 } },
    ] },
    { id: 'relationship-strategy-q8', prompt: '两个人都想让日常相处舒服一点，你更愿意先尝试？', options: [
      { label: '一起调整一件生活小事，看看效果', value: 0, dimensions: { relationCooperate: 1 } },
      { label: '各自留一点空间，整理需要后再交换想法', value: 1, dimensions: { relationPause: 1 } },
      { label: '找个合适时刻，聊聊各自觉得舒服的方式', value: 2, dimensions: { relationClarify: 1 } },
    ] },
  ],
  scoring: { mode: 'dimensions', dimensions: [
    { id: 'relationClarify', label: '先说清楚', resultId: 'word-bridge' },
    { id: 'relationCooperate', label: '一起行动', resultId: 'shared-step' },
    { id: 'relationPause', label: '留出缓冲', resultId: 'breathing-space' },
  ] },
  results: {
    'word-bridge': { title: '用话搭一座桥', summary: '这次选择里，你更常从确认想法、说明需要开始。清晰的表达可能是你建立理解的一条熟悉路径。', description: '说清楚不等于一次谈完；对方的意愿、时机和倾听空间同样重要。', recommendations: ['用一个具体事件和一个需要开启谈话。', '先确认对方现在是否有精力聊，再展开。'] },
    'shared-step': { title: '一起走一小步', summary: '这次选择里，你更常通过共同活动或小行动靠近。做一点具体的事，可能让连接更容易发生。', description: '行动不必承担所有沟通功能；若分歧仍在，之后仍可以把需要说出来。', recommendations: ['提出一个双方都能拒绝或调整的小行动邀请。', '行动之后问问彼此感受，看看是否还需要谈清楚。'] },
    'breathing-space': { title: '给相处留口气', summary: '这次选择里，你更常先留出时间和空间。缓一缓可能帮助你整理自己，再回到相处中。', description: '缓冲与无限搁置不同。愿意继续处理的事，可以约定回来的时间；你也有权拒绝不愿接受的请求。', recommendations: ['需要暂停时，说清楚预计何时再联系。', '整理期间记下真正想表达的一件事。'] },
  },
  source: originalSource,
  safety: { ...preferenceSafety, audience: '希望观察日常相处的成年人。只考虑基本安全、彼此尊重的关系；涉及控制、威胁或伤害时，优先寻求安全与支持，本探索不提供应对策略。' },
  share: { title: '我的日常相处招式', description: 'Colorloops 原创相处偏好探索；匿名卡片不含姓名、答案或分数。' },
}

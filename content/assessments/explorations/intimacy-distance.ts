import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: desired closeness versus personal space within a self-chosen safe relationship.
// Direct items seek shared time; reverse items prefer space. Neither pole is healthier.
export const intimacyDistance: ExplorationAssessmentDefinition = {
  slug: 'intimacy-distance', title: '舒服的距离', kind: 'exploration', risk: 'low', release: 'released',
  description: '想一段让你基本安心的友情、亲情或伴侣关系。此刻，你更需要靠近还是一点空间？',
  category: '亲密与边界', estimatedMinutes: 2,
  questions: [
    { id: 'intimacy-distance-q1', prompt: '有空闲时，我希望和这个人多待一会儿。', options },
    { id: 'intimacy-distance-q2', prompt: '相处一段时间后，我更想安排一段不被打扰的独处。', options, reverse: true },
    { id: 'intimacy-distance-q3', prompt: '发生日常小事时，我想及时和这个人分享。', options },
    { id: 'intimacy-distance-q4', prompt: '做个人安排时，我更希望先独立决定，再告诉对方。', options, reverse: true },
    { id: 'intimacy-distance-q5', prompt: '一起做平凡的小事，符合我最近想要的相处方式。', options },
    { id: 'intimacy-distance-q6', prompt: '一天没有联系时，我享受这段属于自己的时间。', options, reverse: true },
    { id: 'intimacy-distance-q7', prompt: '我希望彼此比现在更常交流各自的近况。', options },
    { id: 'intimacy-distance-q8', prompt: '即使我们相处融洽，我仍更想保留各自的活动时段。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'room-to-breathe' }, { min: 8, max: 15, resultId: 'flexible-distance' }, { min: 16, max: 24, resultId: 'shared-moments' },
  ] },
  results: {
    'room-to-breathe': { title: '留白也亲近', summary: '在你想到的这段关系里，最近的你可能更希望保留个人空间。这不直接说明感情淡或不愿承诺。', description: '需要空间与在乎对方可以同时存在；重要的是彼此能否理解和协商。', recommendations: ['把“想自己待会儿”说明为具体时段和需要。', '和对方约定一个双方都舒服的联系方式。'] },
    'flexible-distance': { title: '靠近与留白之间', summary: '你似乎既想共享一些时刻，也希望保留自己的节奏。距离可能随当天的状态而变。', description: '结果不能代表对方的需要，更不能替两个人决定关系走向。', recommendations: ['分别说出一件想一起做和想独自做的事。', '临时需要调整安排时，及时说明变化。'] },
    'shared-moments': { title: '想多靠近一点', summary: '最近你可能更期待陪伴、分享和一起生活的片刻。这是一种当下的愿望，不是对关系的要求书。', description: '靠近需要双方愿意；对方需要空间时，也不一定是否定你。', recommendations: ['用一个具体邀请表达想念，并给对方选择空间。', '询问对方喜欢的陪伴方式，寻找交集。'] },
  },
  source: originalSource,
  safety: { ...explorationSafety, recallPeriod: '选定同一段基本安全、彼此尊重的关系，按最近两周作答。没有合适关系时可跳过；本探索不适用于解释控制、威胁或伤害。' },
  share: { title: '我舒服的关系距离', description: '分享当下的相处偏好；匿名卡片不含姓名、答案或分数。' },
}

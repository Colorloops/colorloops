import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: preserving selfhood and workable boundaries in a chosen safe romantic
// relationship. Even items reverse self-erasure; the score never judges love or commitment.
export const loveSelf: ExplorationAssessmentDefinition = {
  slug: 'love-self', title: '恋爱时，你还剩多少自己？', kind: 'exploration', risk: 'low', release: 'released',
  description: '想一段基本安全、彼此尊重的恋爱关系，看看亲近之中，你是否还保有自己的意愿、节奏和边界。',
  category: '亲密关系', estimatedMinutes: 2,
  questions: [
    { id: 'love-self-q1', prompt: '在这段恋爱关系里，我会为自己的兴趣和生活节奏留位置。', options },
    { id: 'love-self-q2', prompt: '为了配合伴侣，我常取消原本对自己重要的安排。', options, reverse: true },
    { id: 'love-self-q3', prompt: '做共同决定时，我能说出自己的真实意愿。', options },
    { id: 'love-self-q4', prompt: '两个人意见不同时，我会因为担心失去关系而放弃自己的边界。', options, reverse: true },
    { id: 'love-self-q5', prompt: '即使关系亲密，我仍能维持自己的朋友、兴趣或独处时间。', options },
    { id: 'love-self-q6', prompt: '关系气氛不好时，我会先把责任全归到自己身上。', options, reverse: true },
    { id: 'love-self-q7', prompt: '面对不舒服的要求，我能表达限制，并允许对方作出回应。', options },
    { id: 'love-self-q8', prompt: '我常把伴侣的需要当成必须立刻满足的任务。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'make-room' }, { min: 8, max: 15, resultId: 'practice-care' }, { min: 16, max: 24, resultId: 'include-yourself' },
  ] },
  results: {
    'make-room': { title: '先把自己放回关系里', summary: '在你想到的这段关系里，自己的安排、需要或边界可能常常退到后面。亲密不需要以消失自己来证明。', description: '现实条件、相处习惯和安全感都会影响选择；结果不是在责怪你，也不能判断一段关系的好坏。', recommendations: ['先找回一件对你重要、又现实可行的小安排。', '面对不确定的请求，试试先说“我需要想一想再回复”。'] },
    'practice-care': { title: '在靠近里练习站稳', summary: '你有时能保留自己的节奏，也可能在关系紧张或对方有需要时，把自己放到很后面。', description: '边界不是一次说完的规则，而是两个人在具体事情里持续理解和协商。', recommendations: ['选一个最容易说明的边界，用具体时间或做法表达。', '分别写下一件想一起做和想独自保留的事。'] },
    'include-yourself': { title: '亲近时，自己也在场', summary: '在这次作答里，你似乎能在亲近和照顾关系的同时，保有自己的意愿、连接和生活节奏。', description: '能保有自己不代表凡事独立，也不保证双方总能一致；接受支持和调整边界都可以是选择。', recommendations: ['留意一种帮助你保持自我的相处方式。', '在下一次共同决定里，也问问伴侣真正需要什么。'] },
  },
  source: originalSource,
  safety: {
    ...explorationSafety,
    audience: '希望观察恋爱中自我与边界的成年人。控制、威胁、羞辱或伤害不是普通的边界分歧；遇到这些情况时，请优先寻求现实中的安全与支持。',
    recallPeriod: '请选择当前或过去一段基本安全、彼此尊重的恋爱关系，按相处较稳定的一段时期作答；没有合适关系或不想回想时，可以跳过整个探索。',
  },
  share: { title: '恋爱时，我还剩多少自己？', description: '一次关于亲近、自我与边界的观察；匿名卡片不含姓名、答案或分数。' },
}

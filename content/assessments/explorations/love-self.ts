import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: practiced self-consideration in ordinary decisions, not self-worth.
// Even items reverse self-neglect/self-criticism; the score never measures deservingness.
export const loveSelf: ExplorationAssessmentDefinition = {
  slug: 'love-self', title: '把自己放哪儿', kind: 'exploration', risk: 'low', release: 'released',
  description: '照顾别人和处理事情时，你有没有把自己也算进去？观察日常里的自我关照。',
  category: '自我关照', estimatedMinutes: 2,
  questions: [
    { id: 'love-self-q1', prompt: '安排一天的事情时，我会给自己的基本需要留位置。', options },
    { id: 'love-self-q2', prompt: '一件事没做好，我会在心里反复责备自己。', options, reverse: true },
    { id: 'love-self-q3', prompt: '答应别人之前，我会先确认自己的时间和意愿。', options },
    { id: 'love-self-q4', prompt: '即使身体已经疲惫，我仍觉得休息需要先获得许可。', options, reverse: true },
    { id: 'love-self-q5', prompt: '遇到困难时，我愿意为自己寻找具体帮助。', options },
    { id: 'love-self-q6', prompt: '为了不让别人失望，我把自己的需要一再往后放。', options, reverse: true },
    { id: 'love-self-q7', prompt: '回顾一件做过的事，我能认可自己付出的努力。', options },
    { id: 'love-self-q8', prompt: '只有达到很高的要求，我才允许自己感到满意。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'make-room' }, { min: 8, max: 15, resultId: 'practice-care' }, { min: 16, max: 24, resultId: 'include-yourself' },
  ] },
  results: {
    'make-room': { title: '给自己留个座位', summary: '最近，你可能经常先照顾要求和期待，再想到自己。值得被照顾这件事，并不需要用完成任务来交换。', description: '环境与责任可能限制你的选择；结果不是在责怪你“还不够爱自己”。', recommendations: ['今天先满足一个容易忽略的需要，例如吃饭或短暂休息。', '面对不确定的请求，试试先说“我确认一下再回复”。'] },
    'practice-care': { title: '正在练习照顾自己', summary: '你已经有把自己放进考虑的时刻，也可能在压力大时又把自己的需要往后移。', description: '关照自己可以是可重复的小选择，不需要每次都做到坚定或温柔。', recommendations: ['找出一个你比较容易维护的边界，继续练习。', '把一句自责改写成一个能行动的具体问题。'] },
    'include-yourself': { title: '自己也在名单里', summary: '最近你似乎能在承担责任的同时，照顾自己的需要、限制和努力。', description: '这不代表任何时候都必须独立应对；接受照顾也可以是你选择的一部分。', recommendations: ['记下一个对你有效的自我关照动作。', '当熟悉的方法不够用时，允许自己寻求支持。'] },
  },
  source: originalSource, safety: explorationSafety,
  share: { title: '我把自己放在哪儿', description: '一次关于自我关照的小观察；匿名卡片不含姓名、答案或分数。' },
}

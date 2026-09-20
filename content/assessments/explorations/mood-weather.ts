import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: felt emotional room in ordinary moments, not a depression/anxiety measure.
// Direct items notice room and ease; reverse items notice crowding and friction.
export const moodWeather: ExplorationAssessmentDefinition = {
  slug: 'mood-weather', title: '心情天气', kind: 'exploration', risk: 'low', release: 'released',
  description: '不要求每天晴朗。看看最近的心情有多少舒展的空隙，给当下找一个天气比喻。',
  category: '情绪状态', estimatedMinutes: 2,
  questions: [
    { id: 'mood-weather-q1', prompt: '日常的小片刻，会让我感到一点轻松。', options },
    { id: 'mood-weather-q2', prompt: '琐事接连出现时，我感觉心里挤得没有空隙。', options, reverse: true },
    { id: 'mood-weather-q3', prompt: '一天里，我能找到愿意慢慢享受的时刻。', options },
    { id: 'mood-weather-q4', prompt: '没有特别的事情发生，我也觉得心情有些沉。', options, reverse: true },
    { id: 'mood-weather-q5', prompt: '回顾一天时，我能看见其中让我舒心的部分。', options },
    { id: 'mood-weather-q6', prompt: '周围一点小变化，就容易让我的心情紧绷。', options, reverse: true },
    { id: 'mood-weather-q7', prompt: '我有一些时刻，能暂时放下烦心事，享受眼前。', options },
    { id: 'mood-weather-q8', prompt: '做平常喜欢的事时，我仍感到心里装着很多负担。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'shelter' }, { min: 8, max: 15, resultId: 'cloud-break' }, { min: 16, max: 24, resultId: 'open-sky' },
  ] },
  results: {
    shelter: { title: '需要一处避雨檐', summary: '最近轻松的空隙可能比较少。你可以先为自己留出一点遮挡风雨的空间，不必急着让心情变好。', description: '天气只是表达感受的比喻，无法判断任何疾病，也不能预测下一天的心情。', recommendations: ['今天少安排一件可以推迟的小事。', '向一个可信赖的人描述具体感受，不必先整理出原因。'] },
    'cloud-break': { title: '云隙里有光', summary: '最近的体验里，舒心和沉重可能交替出现。允许两者同时存在，比强迫自己一直开心更贴近实际。', description: '可以留意哪些时间、环境或陪伴，给了你一点呼吸的空间。', recommendations: ['记下一个让你稍微松开的片刻。', '下次心情拥挤时，先找一个能降低刺激的地方。'] },
    'open-sky': { title: '有空舒展的晴天', summary: '最近你似乎能在日常里找到较多舒心时刻，也有一些空间接住情绪变化。', description: '这样的状态值得享受；偶尔有阴天也不意味着你做错了什么。', recommendations: ['为正在滋养你的日常习惯留出时间。', '记住一种有效的照顾方式，留给以后需要的自己。'] },
  },
  source: originalSource, safety: explorationSafety,
  share: { title: '我的心情天气观察', description: '用天气表达此刻感受；匿名卡片不含姓名、答案或分数。' },
}

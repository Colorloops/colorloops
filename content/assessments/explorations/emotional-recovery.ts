import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: access to settling routines after everyday upset, not resilience capacity.
// Even items reverse lingering activation; slow recovery is not framed as personal failure.
export const emotionalRecovery: ExplorationAssessmentDefinition = {
  slug: 'emotional-recovery', title: '情绪回弹', kind: 'exploration', risk: 'low', release: 'released',
  description: '小波折之后，什么能让你慢慢安定？观察最近恢复情绪的空间和支持。',
  category: '情绪与恢复', estimatedMinutes: 2,
  questions: [
    { id: 'emotional-recovery-q1', prompt: '遇到不顺心的小事后，我能找到让自己稍微安定的做法。', options },
    { id: 'emotional-recovery-q2', prompt: '事情已经结束，我仍长时间反复想着当时的不快。', options, reverse: true },
    { id: 'emotional-recovery-q3', prompt: '心情被打乱时，我能暂缓一会儿再处理接下来的事。', options },
    { id: 'emotional-recovery-q4', prompt: '一次小摩擦，会占据我接下来大半天的心情。', options, reverse: true },
    { id: 'emotional-recovery-q5', prompt: '情绪起伏时，我能用得上自己信任的支持。', options },
    { id: 'emotional-recovery-q6', prompt: '想恢复平静时，我不知道有什么做法适合自己。', options, reverse: true },
    { id: 'emotional-recovery-q7', prompt: '经过适合自己的休息，我能逐渐回到日常节奏。', options },
    { id: 'emotional-recovery-q8', prompt: '即使有空休息，我仍被之前的烦恼拉住。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'more-buffer' }, { min: 8, max: 15, resultId: 'finding-footing' }, { min: 16, max: 24, resultId: 'usable-anchors' },
  ] },
  results: {
    'more-buffer': { title: '需要更厚的缓冲', summary: '最近的小波折可能会停留比较久，或者你暂时用不上合适的支持。恢复得慢不代表你脆弱。', description: '持续的压力和缺少休息都会影响恢复；这份结果无法衡量你的韧性或未来表现。', recommendations: ['情绪还很满时，先把一项非紧急决定延后。', '尝试联系一个愿意听你说话的人，说明你需要倾听还是协助。'] },
    'finding-footing': { title: '慢慢找回落脚点', summary: '你似乎有一些能帮助自己安定的方式，但它们并非每次都够用。可以继续观察哪些条件让恢复更容易。', description: '同一种方法在不同日子有不同效果，很常见；不必把无效的一次归咎于自己。', recommendations: ['记录一次从烦躁到稍缓的过程，找出其中的小帮助。', '为最常见的烦恼准备一个容易启动的休息动作。'] },
    'usable-anchors': { title: '有几处安定的落点', summary: '最近你似乎能使用休息、调整或支持，让自己从日常波折中逐渐回到生活。', description: '有方法不等于必须快速恢复；更大的事情也可能需要更多时间和帮助。', recommendations: ['把有效的安定方式写成一张简短清单。', '保留与支持者的联系，不必等到非常难受才开口。'] },
  },
  source: originalSource,
  safety: { ...explorationSafety, recallPeriod: '回想最近两周的日常小挫折；没有相关经历时可暂时跳过。本探索不用于评估重大创伤后的恢复。' },
  share: { title: '我的情绪恢复观察', description: '看看当下可用的恢复支持；匿名卡片不含姓名、答案或分数。' },
}

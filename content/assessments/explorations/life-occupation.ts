import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { explorationSafety, frequencyOptions as options, originalSource } from './shared'

// Single axis: how much one self-chosen concern occupies attention, emotion, time, and
// daily choices. Even items reverse available mental room; this is not a symptom screen.
export const lifeOccupation: ExplorationAssessmentDefinition = {
  slug: 'life-occupation', title: '这件事，正在占据你多少生活？', kind: 'exploration', risk: 'low', release: 'released',
  description: '先选定一件最近挂心的事，看看它进入了多少注意力、情绪、时间和日常选择。',
  category: '成长与选择', estimatedMinutes: 2,
  questions: [
    { id: 'life-occupation-q1', prompt: '醒来或准备睡觉时，这件事常常先进入我的脑海。', options },
    { id: 'life-occupation-q2', prompt: '做其他事情时，我能把这件事暂时放在一边，把注意力带回眼前。', options, reverse: true },
    { id: 'life-occupation-q3', prompt: '我会因为这件事反复查看消息、资料或相关线索。', options },
    { id: 'life-occupation-q4', prompt: '这件事之外，我仍有一些时段可以放松或投入别的兴趣。', options, reverse: true },
    { id: 'life-occupation-q5', prompt: '这件事的变化，很容易带动我当天大部分的情绪。', options },
    { id: 'life-occupation-q6', prompt: '和别人聊不同话题时，我能不把谈话绕回这件事。', options, reverse: true },
    { id: 'life-occupation-q7', prompt: '我会围绕这件事调整原本的休息、见面或日常安排。', options },
    { id: 'life-occupation-q8', prompt: '即使这件事还没有答案，我也知道什么时候先停下来。', options, reverse: true },
  ],
  scoring: { mode: 'bands', bands: [
    { min: 0, max: 7, resultId: 'small-opening' }, { min: 8, max: 15, resultId: 'protected-pocket' }, { min: 16, max: 24, resultId: 'room-for-choice' },
  ] },
  results: {
    'small-opening': { title: '它还留在生活的一角', summary: '这件事会被你想起，但目前似乎没有占满大部分注意力和安排。你仍有一些空间回到其他人和事。', description: '占据程度会随进展和环境改变；较低的分数不代表这件事不重要。', recommendations: ['记下你已经能暂时放下它的时刻。', '保留一种让生活继续向前的小安排。'] },
    'protected-pocket': { title: '它正在反复回来', summary: '这件事似乎会多次进入你的注意力、情绪或安排，但生活里仍有一些没有被它占据的部分。', description: '反复想到一件未解决的事很常见；先观察触发它的时刻，不必急着责备自己。', recommendations: ['给思考这件事设一个明确时段，结束后转向具体活动。', '把“我能做什么”和“现在无法决定什么”分开写下。'] },
    'room-for-choice': { title: '它几乎占满了视线', summary: '这件事最近可能进入了许多时刻，影响情绪、注意力、休息或原本的安排。先争取一点不围绕它运转的空间。', description: '这不是焦虑、强迫或其他状况的判断。若这种占据持续影响睡眠、进食、工作或安全，请考虑寻求可信赖的人或专业支持。', recommendations: ['先保护一段不继续查找或处理它的短时间。', '告诉一个可信赖的人：这件事正在怎样影响你的日常。'] },
  },
  source: originalSource,
  safety: {
    ...explorationSafety,
    audience: '希望观察一件具体挂心事如何影响日常的成年人。若这件事涉及即时危险或人身安全，请优先联系现实中的支持与紧急资源。',
    recallPeriod: '请先选定同一件最近两周持续挂心的事，再按这段时间的实际体验作答；没有合适的事或不想继续时，可以跳过。',
  },
  share: { title: '这件事，占据了我多少生活？', description: '观察一件挂心事在日常里的位置；匿名卡片不含姓名、答案或分数。' },
}

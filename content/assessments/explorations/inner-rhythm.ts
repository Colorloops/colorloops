import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { originalSource, preferenceSafety } from './shared'

// Three equally available preferences: cadence (regular steps), immersion (long focus),
// variation (switching inputs). One vote per scenario; rotating option order avoids a fixed column.
// These are original working-rhythm metaphors, not chronotypes or executive-function measures.
export const innerRhythm: ExplorationAssessmentDefinition = {
  slug: 'inner-rhythm', title: '内在节拍', kind: 'exploration', risk: 'low', release: 'released',
  description: '你更习惯怎样进入状态？从匀速推进、整段沉浸、灵活换挡三种节奏里，观察最近的偏好。',
  category: '生活节奏', estimatedMinutes: 3,
  questions: [
    { id: 'inner-rhythm-q1', prompt: '有一件想做的小项目，你更愿意怎样开始？', options: [
      { label: '每天留一小段固定时间', value: 0, dimensions: { cadence: 1 } },
      { label: '找个整块时间，先深入做一轮', value: 1, dimensions: { immersion: 1 } },
      { label: '先试几种入口，哪种顺手就从哪种开始', value: 2, dimensions: { variation: 1 } },
    ] },
    { id: 'inner-rhythm-q2', prompt: '周末有半天空闲，你更期待哪种安排？', options: [
      { label: '专心做一件喜欢的事，暂时不切换', value: 0, dimensions: { immersion: 1 } },
      { label: '跟着兴趣，在几件小事之间自由转转', value: 1, dimensions: { variation: 1 } },
      { label: '按熟悉的顺序，慢慢完成几个日常环节', value: 2, dimensions: { cadence: 1 } },
    ] },
    { id: 'inner-rhythm-q3', prompt: '手头的事暂时卡住时，你通常更想怎么调整？', options: [
      { label: '换个场景或做法，给自己一点新输入', value: 0, dimensions: { variation: 1 } },
      { label: '缩小今天的一步，按原来的节奏继续', value: 1, dimensions: { cadence: 1 } },
      { label: '暂时减少其他安排，把这一处想透', value: 2, dimensions: { immersion: 1 } },
    ] },
    { id: 'inner-rhythm-q4', prompt: '学一项新爱好时，哪种方式更吸引你？', options: [
      { label: '短时间、常出现，逐步积累手感', value: 0, dimensions: { cadence: 1 } },
      { label: '一次投入久一点，把某个环节弄明白', value: 1, dimensions: { immersion: 1 } },
      { label: '交替尝试不同练习，保持新鲜感', value: 2, dimensions: { variation: 1 } },
    ] },
    { id: 'inner-rhythm-q5', prompt: '给自己布置一个舒服的做事环境，你会优先考虑？', options: [
      { label: '能连续待一阵子，不被频繁叫走', value: 0, dimensions: { immersion: 1 } },
      { label: '可以随时换位置或换工具', value: 1, dimensions: { variation: 1 } },
      { label: '熟悉的摆放和容易重复的开始步骤', value: 2, dimensions: { cadence: 1 } },
    ] },
    { id: 'inner-rhythm-q6', prompt: '安排几件都不着急的事情，你更愿意？', options: [
      { label: '交错着做，跟着当时的状态调整', value: 0, dimensions: { variation: 1 } },
      { label: '每件分一点时间，保持规律推进', value: 1, dimensions: { cadence: 1 } },
      { label: '一次集中处理一件，再换下一件', value: 2, dimensions: { immersion: 1 } },
    ] },
    { id: 'inner-rhythm-q7', prompt: '结束一天时，哪种体验更让你觉得顺畅？', options: [
      { label: '几个小步骤按自己的步速推进了', value: 0, dimensions: { cadence: 1 } },
      { label: '有一段时间沉在一件事里', value: 1, dimensions: { immersion: 1 } },
      { label: '接触了不同内容，转换得很自在', value: 2, dimensions: { variation: 1 } },
    ] },
    { id: 'inner-rhythm-q8', prompt: '要为下周留一份支持，你更想留什么？', options: [
      { label: '一段能深入做事的大块空档', value: 0, dimensions: { immersion: 1 } },
      { label: '几个可选安排，让自己临时挑选', value: 1, dimensions: { variation: 1 } },
      { label: '一个每天都容易执行的小习惯', value: 2, dimensions: { cadence: 1 } },
    ] },
  ],
  scoring: { mode: 'dimensions', dimensions: [
    { id: 'cadence', label: '匀速推进', resultId: 'small-steps' },
    { id: 'immersion', label: '整段沉浸', resultId: 'long-note' },
    { id: 'variation', label: '灵活换挡', resultId: 'changing-beat' },
  ] },
  results: {
    'small-steps': { title: '小步有节拍', summary: '这次选择更偏向规律的小步推进。容易重复的开始方式，可能比偶尔的大冲刺更贴近你的习惯。', description: '你也可以有沉浸或换挡的时刻；结果只取这次选择中较多的一种节奏，同分按介绍顺序展示。', recommendations: ['把想做的事缩成一个容易重复的起步动作。', '允许偶尔中断，从下一次小步继续。'] },
    'long-note': { title: '喜欢一个长音', summary: '这次选择更偏向连续沉浸。留出整段时间，可能让你更容易享受专注和深入的过程。', description: '这不是专注能力评分；日程能否允许整段时间，也会影响你的选择。', recommendations: ['为一件重要的事提前争取一段少打断的时间。', '在投入前设一个温和的休息提醒。'] },
    'changing-beat': { title: '换个拍子也顺', summary: '这次选择更偏向灵活切换。新输入、不同场景或多种做法，可能更容易唤起你的参与感。', description: '偏好变化不意味着无法坚持；你也可以给每次转换留一个接续点。', recommendations: ['为同一件事准备两种可替换的做法。', '切换前写一句“下次从这里继续”。'] },
  },
  source: originalSource, safety: preferenceSafety,
  share: { title: '我的内在节拍', description: '分享最近更顺手的生活节奏；匿名卡片不含姓名、答案或分数。' },
}

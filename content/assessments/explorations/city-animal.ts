import type { ExplorationAssessmentDefinition } from '@/lib/assessments/types'
import { originalSource, preferenceSafety } from './shared'

// Original city archetypes: roving curiosity (sparrow), sheltered observation (cat),
// and tending familiar places (squirrel). Metaphors only; no film/personality-system association.
// Each scenario offers one equally weighted choice per dimension; option positions rotate.
export const cityAnimal: ExplorationAssessmentDefinition = {
  slug: 'city-animal', title: '城市动物图鉴', kind: 'exploration', risk: 'low', release: 'released',
  description: '把日常偏好画成一种小动物：街巷探索、角落观察、熟地经营。找找与你此刻相像的城市身影。',
  category: '趣味自我探索', estimatedMinutes: 3,
  questions: [
    { id: 'city-animal-q1', prompt: '比约定时间早到一条街，你更想做什么？', options: [
      { label: '顺着没走过的小路看看', value: 0, dimensions: { cityRove: 1 } },
      { label: '找个舒服角落，观察周围', value: 1, dimensions: { cityObserve: 1 } },
      { label: '去熟悉的小店，和店主打个招呼', value: 2, dimensions: { cityTend: 1 } },
    ] },
    { id: 'city-animal-q2', prompt: '想在城市里给自己放个短假，你偏爱？', options: [
      { label: '安静坐着，看树影或来往的人', value: 0, dimensions: { cityObserve: 1 } },
      { label: '重访喜欢的地方，延续一个小仪式', value: 1, dimensions: { cityTend: 1 } },
      { label: '挑一个陌生街区，随意走走', value: 2, dimensions: { cityRove: 1 } },
    ] },
    { id: 'city-animal-q3', prompt: '搬到新的住处，你最想先安排的是？', options: [
      { label: '布置常用物件，让每天过得顺手', value: 0, dimensions: { cityTend: 1 } },
      { label: '探索附近不同的路和去处', value: 1, dimensions: { cityRove: 1 } },
      { label: '找出最安静、最有安全感的位置', value: 2, dimensions: { cityObserve: 1 } },
    ] },
    { id: 'city-animal-q4', prompt: '朋友请你选一个见面地点，你倾向于？', options: [
      { label: '一起尝试刚发现的新地方', value: 0, dimensions: { cityRove: 1 } },
      { label: '选能安静聊天、不太拥挤的角落', value: 1, dimensions: { cityObserve: 1 } },
      { label: '选大家熟悉、细节都心里有数的老地方', value: 2, dimensions: { cityTend: 1 } },
    ] },
    { id: 'city-animal-q5', prompt: '走进一座公园，你更容易被什么吸引？', options: [
      { label: '一处适合慢慢看景的长椅', value: 0, dimensions: { cityObserve: 1 } },
      { label: '常有人照料、有季节变化的小花圃', value: 1, dimensions: { cityTend: 1 } },
      { label: '通向另一片景色的岔路', value: 2, dimensions: { cityRove: 1 } },
    ] },
    { id: 'city-animal-q6', prompt: '记录一周的生活，你更想留下哪类片段？', options: [
      { label: '熟悉的人、物和逐渐积累的小变化', value: 0, dimensions: { cityTend: 1 } },
      { label: '第一次遇见的新鲜事', value: 1, dimensions: { cityRove: 1 } },
      { label: '容易被忽略的光线、声音和细节', value: 2, dimensions: { cityObserve: 1 } },
    ] },
    { id: 'city-animal-q7', prompt: '日常路线有三种都方便的选择，你更想？', options: [
      { label: '偶尔换一条，看看会遇见什么', value: 0, dimensions: { cityRove: 1 } },
      { label: '走安静些、可以慢慢留意环境的一条', value: 1, dimensions: { cityObserve: 1 } },
      { label: '走熟悉的一条，顺路照顾固定的小事', value: 2, dimensions: { cityTend: 1 } },
    ] },
    { id: 'city-animal-q8', prompt: '如果给城市生活加一个小角落，你会选？', options: [
      { label: '可独自停留的窗边位置', value: 0, dimensions: { cityObserve: 1 } },
      { label: '可以反复打理、慢慢长成的微型花园', value: 1, dimensions: { cityTend: 1 } },
      { label: '一张标着待探索地点的小地图', value: 2, dimensions: { cityRove: 1 } },
    ] },
  ],
  scoring: { mode: 'dimensions', dimensions: [
    { id: 'cityRove', label: '街巷探索', resultId: 'street-sparrow' },
    { id: 'cityObserve', label: '角落观察', resultId: 'window-cat' },
    { id: 'cityTend', label: '熟地经营', resultId: 'garden-squirrel' },
  ] },
  results: {
    'street-sparrow': { title: '街巷小雀', summary: '这次的你更像在街巷间寻找新发现的小雀：一条新路、一个意外的小店，都可能点亮日常。', description: '这是 Colorloops 原创比喻，没有动物性格或科学分类依据。你也可能同时喜欢安静和熟悉的地方。', recommendations: ['挑一个容易到达的新地方，给好奇心一小段时间。', '为探索留一个舒服的返程时间，累了就回去。'] },
    'window-cat': { title: '窗边小猫', summary: '这次的你更像坐在窗边观察的小猫：不必赶着参与每件事，细节和安静的停留也很有意思。', description: '这个比喻只来自本次生活选择，不说明你冷淡、内向或不擅长社交。', recommendations: ['找一个能安心停留的角落，观察五分钟日常变化。', '把一个你注意到的小细节分享给愿意听的人。'] },
    'garden-squirrel': { title: '花园松鼠', summary: '这次的你更像经营小花园的松鼠：喜欢熟悉的地方，也愿意通过反复照料让日常慢慢长出质感。', description: '喜欢积累不意味着害怕变化；熟悉感和新鲜感都可以有自己的位置。', recommendations: ['照顾一件已有的小事，让熟悉的地方更舒服。', '给一个固定习惯加一点自己喜欢的新变化。'] },
  },
  source: originalSource, safety: preferenceSafety,
  share: { title: '我的城市动物图鉴', description: 'Colorloops 原创日常动物比喻；匿名卡片不含姓名、答案或分数。' },
}

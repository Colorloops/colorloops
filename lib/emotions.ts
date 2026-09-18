export type EmotionKey = 'anxious' | 'tired' | 'lonely' | 'hurt' | 'lost' | 'unclear'

export type EmotionTheme = {
  label: string
  accent: string
  soft: string
  expression: 'calm' | 'wide' | 'resting' | 'soft' | 'sad' | 'wondering' | 'uncertain'
  companionLabel: string
  recommendation: string
}

export const emotionOptions: Array<{ key: EmotionKey; label: string }> = [
  { key: 'anxious', label: '焦虑' },
  { key: 'tired', label: '疲惫' },
  { key: 'lonely', label: '孤独' },
  { key: 'hurt', label: '委屈' },
  { key: 'lost', label: '迷茫' },
  { key: 'unclear', label: '说不清' },
]

const themes: Record<EmotionKey, EmotionTheme> = {
  anxious: { label: '焦虑', accent: 'var(--violet)', soft: 'color-mix(in srgb, var(--violet) 16%, var(--cream))', expression: 'wide', companionLabel: '陪你把纷乱的念头慢慢放下', recommendation: '试着把反复出现的想法写成一句话，让它从脑内循环变成眼前可以看见的东西。' },
  tired: { label: '疲惫', accent: 'var(--coral)', soft: 'color-mix(in srgb, var(--coral) 16%, var(--cream))', expression: 'resting', companionLabel: '陪你放慢一点', recommendation: '今天不必把所有事情完成。先把最需要的休息，放进你的下一小时。' },
  lonely: { label: '孤独', accent: 'var(--aqua)', soft: 'color-mix(in srgb, var(--aqua) 16%, var(--cream))', expression: 'soft', companionLabel: '陪你靠近一点', recommendation: '孤独不是你哪里做错了。可以从一条不需要立刻回复的消息开始。' },
  hurt: { label: '委屈', accent: 'var(--blush)', soft: 'color-mix(in srgb, var(--blush) 24%, var(--cream))', expression: 'sad', companionLabel: '陪你把委屈说出来', recommendation: '先承认那件事真的让你难受，再决定要不要解释、离开或寻求支持。' },
  lost: { label: '迷茫', accent: 'var(--aqua)', soft: 'color-mix(in srgb, var(--aqua) 10%, color-mix(in srgb, var(--violet) 10%, var(--cream)))', expression: 'wondering', companionLabel: '陪你找一小束光', recommendation: '不用一下子找到答案。选一个最小、最具体的方向，试着往前走一小步。' },
  unclear: { label: '说不清', accent: 'var(--violet)', soft: 'color-mix(in srgb, var(--blush) 10%, color-mix(in srgb, var(--violet) 10%, var(--cream)))', expression: 'uncertain', companionLabel: '陪你待在说不清里', recommendation: '说不清也没有关系。你可以从身体、天气或今天发生的一件小事说起。' },
}

const defaultTheme: EmotionTheme = {
  label: '此刻', accent: 'var(--violet)', soft: 'color-mix(in srgb, var(--violet) 10%, var(--cream))', expression: 'calm', companionLabel: '陪你慢慢靠近自己', recommendation: '不需要给感受命名。先停一停，看看此刻的自己更想被怎样对待。',
}

export function getEmotionTheme(key?: EmotionKey): EmotionTheme {
  return key ? themes[key] : defaultTheme
}

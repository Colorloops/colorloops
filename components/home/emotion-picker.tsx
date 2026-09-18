'use client'

import { emotionOptions, type EmotionKey } from '@/lib/emotions'

export function EmotionPicker({ value, onChange, onSkip }: { value?: EmotionKey; onChange: (key: EmotionKey) => void; onSkip: () => void }) {
  const selectedLabel = emotionOptions.find((option) => option.key === value)?.label

  return (
    <section className="emotion-picker" aria-labelledby="emotion-picker-title">
      <h2 id="emotion-picker-title">今天的你，是什么颜色？</h2>
      <p>不用解释，选一个最接近的就好。</p>
      <div className="emotion-options" aria-label="选择此刻的感受">
        {emotionOptions.map(({ key, label }) => (
          <button key={key} type="button" className="emotion-option" aria-pressed={value === key} onClick={() => onChange(key)}>
            <span aria-hidden="true" className={`emotion-dot emotion-dot-${key}`} />{label}
          </button>
        ))}
      </div>
      <button type="button" className="text-button" onClick={onSkip}>跳过选择</button>
      <p className="visually-hidden" role="status" aria-live="polite">{selectedLabel ? `已选择${selectedLabel}，页面已更新。` : '尚未选择心绪。'}</p>
    </section>
  )
}

import type { EmotionKey, EmotionTheme } from '@/lib/emotions'

export function SoftCompanion({ emotion, theme, compact = false }: { emotion?: EmotionKey; theme: EmotionTheme; compact?: boolean }) {
  const accessibility = compact ? { 'aria-hidden': true } : { role: 'img', 'aria-label': theme.companionLabel }

  return (
    <div className={`soft-companion${compact ? ' is-compact' : ''}`} data-state={emotion ?? 'default'} data-expression={theme.expression} {...accessibility}>
      <div className="companion-aura" style={{ background: `radial-gradient(circle, ${theme.soft} 0%, transparent 68%)` }} />
      <div className="companion-body" style={{ background: `linear-gradient(145deg, ${theme.soft}, #fff)` }}>
        <span className="companion-ear companion-ear-left" /><span className="companion-ear companion-ear-right" />
        <span className="companion-eye companion-eye-left" /><span className="companion-eye companion-eye-right" />
        <span className="companion-mouth" /><span className="companion-heart" style={{ background: theme.accent }}>♥</span>
      </div>
      <span className="companion-shadow" aria-hidden="true" />
    </div>
  )
}

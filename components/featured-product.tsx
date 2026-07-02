'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Zap, Brain, Heart, Sparkles } from 'lucide-react'

const FEATURES = [
  { icon: Brain,    label: '长期记忆',   desc: '记住你说过的每一件事', color: '#a78bfa' },
  { icon: Heart,    label: '情感感知',   desc: '识别情绪，调整回应风格', color: '#ff6b5b' },
  { icon: Zap,      label: '多场景陪伴', desc: '白天专注，深夜倾诉', color: '#fbbf24' },
  { icon: Sparkles, label: '个性进化',   desc: '越聊越懂你', color: '#2dd4bf' },
]

export function FeaturedProduct() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -100px 0px' })

  return (
    <section
      id="featured"
      ref={ref}
      aria-label="主推产品 — AI 电子伴侣"
      style={{
        padding: '7rem 1.5rem',
        background: 'linear-gradient(180deg, #080810 0%, #0c0816 50%, #080810 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 900, height: 900, background: 'radial-gradient(ellipse, rgba(255,107,91,0.06) 0%, rgba(167,139,250,0.04) 40%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.875rem' }}
        >
          <span style={{ width: 28, height: 1, background: '#ff6b5b', display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#ff6b5b', textTransform: 'uppercase' }}>
            Featured Product
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.07 }}
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', color: '#f0f0fa', marginBottom: '3.5rem', lineHeight: 1.2 }}
        >
          核心产品 · 重点推荐
        </motion.h2>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            border: '1px solid rgba(255,107,91,0.22)',
            borderRadius: '1.5rem',
            background: 'rgba(255,107,91,0.04)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 0 60px rgba(255,107,91,0.07), inset 0 0 0 1px rgba(255,107,91,0.08)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {/* LEFT — orbit visual */}
          <div style={{ position: 'relative', minHeight: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem', overflow: 'hidden', background: 'rgba(255,107,91,0.02)' }}>

            {/* Subtle grid */}
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,107,91,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,91,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />

            {/* Orbit rings */}
            {[130, 190, 250].map((r, i) => (
              <div
                key={r}
                aria-hidden="true"
                style={{
                  position: 'absolute', top: '50%', left: '50%',
                  width: r, height: r,
                  transform: 'translate(-50%,-50%)',
                  borderRadius: '50%',
                  border: `1px solid rgba(255,107,91,${0.18 - i * 0.04})`,
                  animation: `spin ${14 + i * 5}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`,
                  pointerEvents: 'none',
                }}
              />
            ))}

            {/* Orbit travelling dots */}
            {[
              { x: 65, y: 0, color: '#ff6b5b', sz: 6, dur: 8 },
              { x: -47.5, y: 82.272, color: '#fbbf24', sz: 4, dur: 12 },
              { x: -62.5, y: -108.253, color: '#2dd4bf', sz: 5, dur: 16 },
              { x: 47.5, y: 82.272, color: '#a78bfa', sz: 4, dur: 10 },
            ].map((d, i) => {
              return (
                <div
                  key={i}
                  aria-hidden="true"
                  style={{
                    position: 'absolute', top: '50%', left: '50%',
                    width: d.sz, height: d.sz,
                    borderRadius: '50%',
                    background: d.color,
                    boxShadow: `0 0 8px ${d.color}`,
                    transform: `translate(calc(-50% + ${d.x}px), calc(-50% + ${d.y}px))`,
                    animation: `orbit-dot-${i} ${d.dur}s linear infinite`,
                    pointerEvents: 'none',
                  }}
                />
              )
            })}

            {/* Center orb */}
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  width: 88, height: 88, borderRadius: '1.5rem',
                  background: 'linear-gradient(135deg, #ff6b5b 0%, #c0392b 100%)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 40px rgba(255,107,91,0.5), 0 0 80px rgba(255,107,91,0.2)',
                }}
              >
                <Heart size={40} color="#fff" strokeWidth={1.8} />
              </motion.div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem', color: '#f0f0fa' }}>AI 电子伴侣</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.35)', marginTop: '0.2rem' }}>companion.colorloops.com</div>
              </div>

              {/* Live badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.28rem 0.75rem', borderRadius: '2rem', background: 'rgba(255,107,91,0.12)', border: '1px solid rgba(255,107,91,0.28)' }}>
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff6b5b', display: 'block', flexShrink: 0 }}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#ff6b5b', letterSpacing: '0.1em' }}>v1.0 · BETA</span>
              </div>
            </div>
          </div>

          {/* RIGHT — content */}
          <div style={{ padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)' }}>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.28rem 0.75rem', borderRadius: '2rem', background: 'rgba(255,107,91,0.10)', border: '1px solid rgba(255,107,91,0.22)', marginBottom: '1.25rem', width: 'fit-content' }}>
              <Sparkles size={12} color="#ff6b5b" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#ff6b5b', letterSpacing: '0.1em' }}>CORE PRODUCT</span>
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', lineHeight: 1.1, marginBottom: '1rem', color: '#f0f0fa' }}>
              你的专属{' '}
              <span style={{ background: 'linear-gradient(135deg, #ff6b5b 0%, #a78bfa 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                AI 电子伴侣
              </span>
            </h3>

            <p style={{ color: 'rgba(240,240,250,0.55)', lineHeight: 1.75, fontSize: '0.88rem', marginBottom: '2rem' }}>
              不只是聊天机器人——它记得你说过的事，理解你的情绪，在你需要时出现，在你想独处时安静等待。基于最新 LLM 技术打造，融入细腻的情感交互设计。
            </p>

            {/* Feature grid 2×2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem', marginBottom: '2rem' }}>
              {FEATURES.map((f, i) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.07 }}
                    style={{
                      padding: '0.875rem 0.875rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      display: 'flex', flexDirection: 'column', gap: '0.375rem',
                    }}
                  >
                    <Icon size={15} color={f.color} />
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.78rem', color: '#f0f0fa' }}>{f.label}</div>
                    <div style={{ fontSize: '0.68rem', color: 'rgba(240,240,250,0.42)', lineHeight: 1.4 }}>{f.desc}</div>
                  </motion.div>
                )
              })}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <motion.a
                href="https://companion.colorloops.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(255,107,91,0.4)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                  padding: '0.65rem 1.5rem', borderRadius: '2rem',
                  background: 'linear-gradient(135deg, #ff6b5b 0%, #c0392b 100%)',
                  color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 600,
                  fontSize: '0.85rem', textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(255,107,91,0.30)',
                }}
              >
                立即体验
                <ArrowUpRight size={15} />
              </motion.a>
              <motion.a
                href="#products"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                  padding: '0.65rem 1.5rem', borderRadius: '2rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.11)',
                  color: 'rgba(240,240,250,0.65)', fontFamily: 'var(--font-display)',
                  fontWeight: 500, fontSize: '0.85rem', textDecoration: 'none',
                }}
              >
                查看所有产品
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Keyframe styles for orbit dots */}
      <style>{`
        @keyframes orbit-dot-0 { from { transform: translate(calc(-50% + 65px), -50%); } to { transform: translate(calc(-50% + 65px), -50%) rotate(360deg) translateX(-65px) rotate(-360deg); } }
        @keyframes orbit-dot-1 { from { transform: translate(calc(-50% + 95px), -50%); } to { transform: translate(calc(-50% + 95px), -50%) rotate(360deg) translateX(-95px) rotate(-360deg); } }
        @keyframes orbit-dot-2 { from { transform: translate(calc(-50% + 125px), -50%); } to { transform: translate(calc(-50% + 125px), -50%) rotate(360deg) translateX(-125px) rotate(-360deg); } }
        @keyframes orbit-dot-3 { from { transform: translate(calc(-50% + 95px), -50%); } to { transform: translate(calc(-50% + 95px), -50%) rotate(-360deg) translateX(-95px) rotate(360deg); } }
      `}</style>
    </section>
  )
}

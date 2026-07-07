'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TRAITS = [
  {
    glyph: '◈',
    label: 'Emotional AI',
    desc: '让 AI 从冷启动工具变成理解语境、情绪和长期关系的产品节点。',
    color: '#ff6b5b',
    bg: 'rgba(255,107,91,0.08)',
    border: 'rgba(255,107,91,0.20)',
  },
  {
    glyph: '◎',
    label: 'Taste Graph',
    desc: '把偏好、场景和微小反馈沉淀成可进化的个人推荐系统。',
    color: '#2dd4bf',
    bg: 'rgba(45,212,191,0.08)',
    border: 'rgba(45,212,191,0.20)',
  },
  {
    glyph: '◐',
    label: 'Decision Tools',
    desc: '在选科、专业和职业路径里，用数据与人情味辅助关键选择。',
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.20)',
  },
  {
    glyph: '◉',
    label: 'Product Lab',
    desc: '用快速原型、真实反馈和强品牌识别，把想法变成可体验的产品。',
    color: '#a78bfa',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.20)',
  },
]

const TAGS = ['Companion AI', 'Recommendation', 'Education', 'Content Lab', 'Product Design', 'TypeScript']

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '0px 0px -120px 0px' })

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="Colorloops 品牌宣言"
      style={{ padding: '6rem 1.5rem', background: '#080810', position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="bg-grid"
        style={{ position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none' }}
      />
      {/* Ambient glow */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '30%', right: '-10%', width: 480, height: 480, background: 'radial-gradient(ellipse, rgba(167,139,250,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <FadeUp>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '3rem' }}>
            <span style={{ width: 28, height: 1, background: '#ff6b5b', display: 'block' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#ff6b5b', textTransform: 'uppercase' }}>Manifest</span>
          </div>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left — intro */}
          <div>
            <FadeUp delay={0.05}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', lineHeight: 1.15, marginBottom: '1.5rem', color: '#f0f0fa' }}>
                构建一个会记忆、
                <br />
                <span style={{
                  background: 'linear-gradient(135deg, #ff6b5b 0%, #a78bfa 60%, #2dd4bf 100%)',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  会推荐、会陪伴的 AI 宇宙。
                </span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'rgba(240,240,250,0.58)', lineHeight: 1.75, fontSize: '0.92rem', marginBottom: '2rem' }}>
                <p>
                  Colorloops / 彩色循环不是单一产品，而是一组围绕个人生活场景生长的 AI 产品节点。
                  它关注人的情绪、偏好、内容兴趣和重要选择，并把这些信号连接成长期可进化的体验。
                </p>
                <p>
                  品牌的四个核心方向是：
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>情感陪伴</span>、
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>个性化推荐</span>、
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>内容文化实验</span>以及
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>教育与职业决策</span>。
                  每个方向都是一个循环：输入真实需求，输出更懂人的智能产品。
                </p>
                <p>
                  视觉上，Colorloops 保留光谱、轨道和信号感；体验上，它追求克制但有生命力的交互。
                  科技感不是噪音，而是让用户感到系统正在回应自己。
                </p>
              </div>
            </FadeUp>

            {/* Tags */}
            <FadeUp delay={0.15}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {TAGS.map((tag, i) => (
                  <span
                    key={tag}
                    style={{
                      padding: '0.28rem 0.75rem', borderRadius: '2rem',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.10)',
                      fontFamily: 'var(--font-mono)', fontSize: '0.7rem',
                      color: 'rgba(240,240,250,0.55)',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      const colors = ['#ff6b5b','#a78bfa','#2dd4bf','#fbbf24','#ff6b5b','#2dd4bf']
                      const t = e.currentTarget
                      t.style.color = colors[i % colors.length]
                      t.style.borderColor = colors[i % colors.length] + '50'
                      t.style.background = colors[i % colors.length] + '10'
                    }}
                    onMouseLeave={e => {
                      const t = e.currentTarget
                      t.style.color = 'rgba(240,240,250,0.55)'
                      t.style.borderColor = 'rgba(255,255,255,0.10)'
                      t.style.background = 'rgba(255,255,255,0.05)'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right — trait cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
            {TRAITS.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  padding: '1.25rem', borderRadius: '1rem',
                  background: t.bg, border: `1px solid ${t.border}`,
                  cursor: 'default',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
                whileHover={{ y: -4, boxShadow: `0 12px 32px ${t.color}18` }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.4rem', color: t.color, marginBottom: '0.6rem', lineHeight: 1 }}>
                  {t.glyph}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.85rem', color: '#f0f0fa', marginBottom: '0.4rem' }}>
                  {t.label}
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'rgba(240,240,250,0.50)', lineHeight: 1.6 }}>
                  {t.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

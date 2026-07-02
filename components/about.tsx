'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TRAITS = [
  {
    glyph: '◈',
    label: '陪伴设计',
    desc: '相信技术可以创造真实的情感连接，让 AI 成为生活的温暖伙伴。',
    color: '#ff6b5b',
    bg: 'rgba(255,107,91,0.08)',
    border: 'rgba(255,107,91,0.20)',
  },
  {
    glyph: '◎',
    label: '推荐智慧',
    desc: '从零食到书影音，用 AI 帮你找到真正适合你的那一个。',
    color: '#2dd4bf',
    bg: 'rgba(45,212,191,0.08)',
    border: 'rgba(45,212,191,0.20)',
  },
  {
    glyph: '◐',
    label: '教育引导',
    desc: '高中选科、大学专业、职业转型 —— 用数据与人情味做决策。',
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.20)',
  },
  {
    glyph: '◉',
    label: 'AI 产品构建',
    desc: '独立开发者视角，快速验证想法，从 0 到 1 打磨有用的产品。',
    color: '#a78bfa',
    bg: 'rgba(167,139,250,0.08)',
    border: 'rgba(167,139,250,0.20)',
  },
]

const TAGS = ['Next.js', 'AI / LLM', 'Product Design', 'TypeScript', '独立开发', '内容创作']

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
      aria-label="关于我"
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
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#ff6b5b', textTransform: 'uppercase' }}>About</span>
          </div>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left — intro */}
          <div>
            <FadeUp delay={0.05}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', lineHeight: 1.15, marginBottom: '1.5rem', color: '#f0f0fa' }}>
                探索人与 AI 之间，
                <br />
                <span style={{
                  background: 'linear-gradient(135deg, #ff6b5b 0%, #a78bfa 60%, #2dd4bf 100%)',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  更有温度的连接。
                </span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'rgba(240,240,250,0.58)', lineHeight: 1.75, fontSize: '0.92rem', marginBottom: '2rem' }}>
                <p>
                  你好，我是 Colorloops / 彩色循环 背后的创造者 —— 一个对 AI 应用充满好奇、喜欢把想法变成实际产品的独立开发者。
                </p>
                <p>
                  我相信 AI 不只是工具，它可以成为陪伴、顾问、甚至是一种新的表达方式。我的产品围绕四个核心方向展开：
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>情感陪伴</span>、
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>个性化推荐</span>、
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>BL 内容与文化</span>以及
                  {' '}<span style={{ color: '#f0f0fa', fontWeight: 500 }}>教育与职业引导</span>。
                </p>
                <p>
                  在产品构建之外，我也持续探索设计、写作与创意表达 —— 希望每一件作品都能让人感受到被理解的温暖。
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

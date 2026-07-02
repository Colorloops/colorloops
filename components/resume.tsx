'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Download, ChevronRight, Circle } from 'lucide-react'

const SKILLS: { group: string; color: string; items: string[] }[] = [
  { group: 'AI & LLM',    color: '#ff6b5b', items: ['LLM 应用开发', 'Prompt Engineering', 'RAG 系统设计', 'OpenAI / Anthropic API'] },
  { group: 'Frontend',    color: '#2dd4bf', items: ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Backend',     color: '#fbbf24', items: ['Node.js', 'Python / FastAPI', 'PostgreSQL', 'Supabase'] },
  { group: 'Product',     color: '#a78bfa', items: ['产品规划', 'Figma 原型', '用户研究', '数据分析'] },
]

const EXPERIENCES = [
  { role: '独立 AI 产品创造者', org: 'Colorloops', period: '2023 — 至今', desc: '独立构建多款 AI 产品，涵盖陪伴、推荐与教育引导赛道。负责产品定义、技术实现与品牌建立。', active: true },
  { role: '产品经理实习', org: '某互联网公司（占位符）', period: '2022 — 2023', desc: '参与 C 端 AI 功能从需求分析到上线全流程，协调设计与研发，负责数据埋点与效果分析。', active: false },
  { role: '前端开发实习', org: '某科技公司（占位符）', period: '2021 — 2022', desc: '使用 React + TypeScript 参与企业级 SaaS 前端开发，负责组件库建设与性能优化。', active: false },
]

const DIRECTIONS = [
  { label: 'AI Product Manager',      cn: 'AI 产品经理',        color: '#ff6b5b' },
  { label: 'AI Application Engineer', cn: 'AI 应用开发工程师',  color: '#2dd4bf' },
  { label: 'Independent Builder',     cn: '独立创作 / 创业',    color: '#fbbf24' },
]

// Typewriter-style console line
function ConsoleLine({ text, color = '#2dd4bf', delay = 0 }: { text: string; color?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -8 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.35, delay }}
      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', lineHeight: 1.6 }}
    >
      <ChevronRight size={11} color={color} style={{ flexShrink: 0 }} />
      <span style={{ color: 'rgba(240,240,250,0.62)' }}>{text}</span>
    </motion.div>
  )
}

export function Resume() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })
  const [activeSkillGroup, setActiveSkillGroup] = useState(0)

  return (
    <section
      id="resume"
      ref={ref}
      aria-label="简历与技能"
      style={{ padding: '7rem 1.5rem', background: '#080810', position: 'relative', overflow: 'hidden' }}
    >
      {/* Grid bg */}
      <div aria-hidden="true" className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.22, pointerEvents: 'none' }} />
      {/* Amber ambient */}
      <div aria-hidden="true" style={{ position: 'absolute', bottom: '-15%', right: '-5%', width: 500, height: 500, background: 'radial-gradient(ellipse, rgba(251,191,36,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow + download */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.875rem' }}>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ width: 28, height: 1, background: '#fbbf24', display: 'block' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#fbbf24', textTransform: 'uppercase' }}>Resume</span>
          </motion.div>

          <motion.a
            href="/resume-colorloops.pdf"
            download
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.2 }}
            whileHover={{ scale: 1.04, boxShadow: '0 4px 20px rgba(251,191,36,0.25)' }}
            whileTap={{ scale: 0.97 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.55rem 1.25rem', borderRadius: '2rem', background: 'rgba(251,191,36,0.10)', border: '1px solid rgba(251,191,36,0.28)', color: '#fbbf24', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.8rem', textDecoration: 'none' }}
          >
            <Download size={13} />
            下载简历
          </motion.a>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.07 }}
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#f0f0fa', lineHeight: 1.15, marginBottom: '3.5rem' }}
        >
          简历 &amp; 技能
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>

          {/* LEFT — terminal console experience */}
          <div>
            {/* Terminal window chrome */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ borderRadius: '1rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)', marginBottom: '1.5rem' }}
            >
              {/* Title bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                {['#ff5f56','#ffbd2e','#27c93f'].map((c) => (
                  <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, display: 'block', opacity: 0.8 }} />
                ))}
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(240,240,250,0.3)', marginLeft: '0.5rem' }}>colorloops — experience.sh</span>
              </div>

              {/* Console body */}
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <ConsoleLine text="$ cat experience.json" color="#2dd4bf" delay={0.15} />
                <ConsoleLine text='{ "loading": true }' color="rgba(240,240,250,0.28)" delay={0.25} />

                {EXPERIENCES.map((e, i) => (
                  <motion.div
                    key={e.role}
                    initial={{ opacity: 0, y: 8 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.45, delay: 0.3 + i * 0.12 }}
                    style={{ paddingLeft: '1rem', borderLeft: `2px solid ${e.active ? '#ff6b5b' : 'rgba(255,255,255,0.1)'}`, paddingTop: '0.25rem', paddingBottom: '0.25rem' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <Circle size={5} color={e.active ? '#ff6b5b' : 'rgba(255,255,255,0.2)'} fill={e.active ? '#ff6b5b' : 'none'} />
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.8rem', color: e.active ? '#f0f0fa' : 'rgba(240,240,250,0.55)' }}>{e.role}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: e.active ? '#ff6b5b' : 'rgba(240,240,250,0.30)', marginBottom: '0.3rem' }}>
                      {e.org} · {e.period}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(240,240,250,0.45)', lineHeight: 1.55 }}>{e.desc}</div>
                  </motion.div>
                ))}

                <ConsoleLine text="// 更多经历请查看完整简历" color="rgba(240,240,250,0.22)" delay={0.7} />
              </div>
            </motion.div>

            {/* Seeking directions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'rgba(240,240,250,0.30)', textTransform: 'uppercase', marginBottom: '0.875rem' }}>求职方向</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {DIRECTIONS.map((d, i) => (
                  <motion.div
                    key={d.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.65 + i * 0.08 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '0.625rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.065)' }}
                  >
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: d.color, boxShadow: `0 0 6px ${d.color}`, flexShrink: 0 }} />
                    <div>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.8rem', color: '#f0f0fa' }}>{d.cn}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.30)', marginLeft: '0.5rem' }}>{d.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — skill matrix */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'rgba(240,240,250,0.30)', textTransform: 'uppercase', marginBottom: '0.875rem' }}>技能矩阵</div>

              {/* Tab group selector */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                {SKILLS.map((g, i) => (
                  <button
                    key={g.group}
                    onClick={() => setActiveSkillGroup(i)}
                    style={{
                      padding: '0.3rem 0.75rem', borderRadius: '2rem', cursor: 'pointer',
                      fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.05em',
                      background: activeSkillGroup === i ? `${g.color}18` : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${activeSkillGroup === i ? g.color + '45' : 'rgba(255,255,255,0.07)'}`,
                      color: activeSkillGroup === i ? g.color : 'rgba(240,240,250,0.38)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {g.group}
                  </button>
                ))}
              </div>

              {/* Skills panel */}
              <motion.div
                key={activeSkillGroup}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ padding: '1.25rem', borderRadius: '0.875rem', background: 'rgba(255,255,255,0.025)', border: `1px solid ${SKILLS[activeSkillGroup].color}22`, marginBottom: '1.25rem' }}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.85rem', color: SKILLS[activeSkillGroup].color, marginBottom: '1rem' }}>
                  {SKILLS[activeSkillGroup].group}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {SKILLS[activeSkillGroup].items.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.05 }}
                      style={{
                        padding: '0.35rem 0.875rem', borderRadius: '2rem',
                        background: `${SKILLS[activeSkillGroup].color}10`,
                        border: `1px solid ${SKILLS[activeSkillGroup].color}28`,
                        fontFamily: 'var(--font-mono)', fontSize: '0.68rem',
                        color: 'rgba(240,240,250,0.72)',
                      }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* All skills condensed */}
              {SKILLS.map((g, gi) => gi !== activeSkillGroup && (
                <motion.div
                  key={g.group}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: gi * 0.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.055)', marginBottom: '0.4rem', cursor: 'pointer' }}
                  onClick={() => setActiveSkillGroup(gi)}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: g.color, flexShrink: 0, opacity: 0.7 }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.35)' }}>{g.group}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.22)', marginLeft: 'auto' }}>{g.items.length} skills</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
              style={{ marginTop: '1.5rem', padding: '1.25rem', borderRadius: '0.875rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.15em', color: 'rgba(240,240,250,0.28)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>教育背景</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.88rem', color: '#f0f0fa', marginBottom: '0.25rem' }}>某知名大学（占位符）</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#2dd4bf', marginBottom: '0.2rem' }}>计算机科学 / 产品设计方向</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(240,240,250,0.28)' }}>2019 — 2023</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

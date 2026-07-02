'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, GitBranch, Terminal } from 'lucide-react'

interface Project {
  title: string
  role: string
  desc: string
  outcome: string
  stack: string[]
  links: { label: string; href: string; type: 'live' | 'github' }[]
  color: string
  period: string
  index: string
}

const PROJECTS: Project[] = [
  {
    index: '01',
    title: '情感陪伴对话系统',
    role: '独立开发者 · 产品设计',
    desc: '基于 GPT-4o 构建的多轮对话情感陪伴系统，支持角色记忆、情绪识别与个性化响应策略。',
    outcome: '完成 MVP，核心对话留存率达 60%+',
    stack: ['Next.js', 'OpenAI API', 'Supabase', 'TypeScript'],
    links: [{ label: '查看演示', href: 'https://companion.colorloops.com', type: 'live' }],
    color: '#ff6b5b',
    period: '2024',
  },
  {
    index: '02',
    title: 'BL 内容推荐引擎',
    role: '全栈开发 · 算法设计',
    desc: '为 BL 文化爱好者构建的个性化内容推荐系统，结合协同过滤与语义相似度匹配。',
    outcome: '建立 1000+ 条目数据库，推荐准确率 75%',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React'],
    links: [{ label: 'GitHub', href: 'https://github.com/colorloops', type: 'github' }],
    color: '#f472b6',
    period: '2024',
  },
  {
    index: '03',
    title: '高中选科决策辅助工具',
    role: '产品经理 · 前端开发',
    desc: '帮助高中生通过问卷测评与 AI 分析，结合兴趣、能力与专业方向做出科学的选科决策。',
    outcome: '完成原型验证，获 50+ 用户正向反馈',
    stack: ['Vue.js', 'OpenAI', 'Node.js', 'MongoDB'],
    links: [{ label: '查看原型', href: 'https://major.colorloops.com', type: 'live' }],
    color: '#2dd4bf',
    period: '2023',
  },
  {
    index: '04',
    title: '个人品牌站 Colorloops',
    role: '独立设计 · 全栈开发',
    desc: '你现在正在看的这个网站。从品牌定义、视觉系统到代码实现，Framer Motion 动效全部独立完成。',
    outcome: '一致的品牌呈现，完整前端能力展示',
    stack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    links: [{ label: 'GitHub', href: 'https://github.com/colorloops', type: 'github' }],
    color: '#fbbf24',
    period: '2025',
  },
]

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex', flexDirection: 'column',
        borderRadius: '1.125rem',
        background: 'rgba(255,255,255,0.028)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderLeft: `3px solid ${p.color}`,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Corner glow */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, width: 180, height: 120, background: `radial-gradient(ellipse at top left, ${p.color}0f 0%, transparent 70%)`, pointerEvents: 'none' }} />

      <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: 0, flex: 1, position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: p.color, letterSpacing: '0.1em' }}>{p.index}</span>
              <span style={{ width: 1, height: 10, background: 'rgba(255,255,255,0.12)', display: 'block' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'rgba(240,240,250,0.35)' }}>{p.period}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: '#f0f0fa', lineHeight: 1.3 }}>{p.title}</h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(240,240,250,0.38)', marginTop: '0.2rem' }}>{p.role}</p>
          </div>
        </div>

        {/* Desc */}
        <p style={{ fontSize: '0.82rem', color: 'rgba(240,240,250,0.52)', lineHeight: 1.68, marginBottom: '1.125rem', flex: 1 }}>{p.desc}</p>

        {/* Outcome terminal box */}
        <div style={{ marginBottom: '1.125rem', padding: '0.75rem 1rem', borderRadius: '0.625rem', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
          <Terminal size={13} color={p.color} style={{ flexShrink: 0, marginTop: 1 }} />
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.28)', display: 'block', marginBottom: '0.2rem' }}>// outcome</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'rgba(240,240,250,0.72)', lineHeight: 1.5 }}>{p.outcome}</span>
          </div>
        </div>

        {/* Stack pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.125rem' }}>
          {p.stack.map((s) => (
            <span
              key={s}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', padding: '0.2rem 0.6rem', borderRadius: '2rem', background: `${p.color}12`, border: `1px solid ${p.color}22`, color: p.color }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.055)' }}>
          {p.links.map((l) => (
            <motion.a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 3 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 500, color: 'rgba(240,240,250,0.50)', textDecoration: 'none' }}
            >
              {l.type === 'github' ? <GitBranch size={13} /> : <ArrowUpRight size={13} />}
              {l.label}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })

  return (
    <section
      id="projects"
      ref={ref}
      aria-label="项目作品集"
      style={{ padding: '7rem 1.5rem', background: 'linear-gradient(180deg, #080810 0%, #0c0c1a 100%)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '20%', right: '-8%', width: 480, height: 480, background: 'radial-gradient(ellipse, rgba(45,212,191,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Eyebrow */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.875rem' }}>
          <span style={{ width: 28, height: 1, background: '#2dd4bf', display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#2dd4bf', textTransform: 'uppercase' }}>Projects</span>
        </motion.div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '3.5rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#f0f0fa', lineHeight: 1.15 }}
          >
            项目作品集
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: '0.83rem', color: 'rgba(240,240,250,0.42)', maxWidth: '22rem', lineHeight: 1.65 }}
          >
            从想法到部署，每个项目都是一次完整的产品构建。
          </motion.p>
        </div>

        {/* 2-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1rem' }}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

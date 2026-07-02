'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircleHeart, UtensilsCrossed, BookHeart, GraduationCap, Briefcase, ArrowUpRight, Plus } from 'lucide-react'

type Status = 'live' | 'beta' | 'building' | 'concept'

interface Product {
  icon: React.ElementType
  name: string
  nameCN: string
  desc: string
  status: Status
  href: string
  color: string
  glow: string
  border: string
  bg: string
  tag: string
}

const STATUS_CONFIG: Record<Status, { label: string; dot: string }> = {
  live:     { label: '已上线',   dot: '#2dd4bf' },
  beta:     { label: '内测中',   dot: '#ff6b5b' },
  building: { label: '开发中',   dot: '#fbbf24' },
  concept:  { label: '概念阶段', dot: '#a78bfa' },
}

const PRODUCTS: Product[] = [
  {
    icon: MessageCircleHeart,
    name: 'AI Electronic Companion',
    nameCN: 'AI 电子伴侣',
    desc: '记忆你、理解你、陪伴你。融合情感计算与个性化记忆的 AI 伴侣产品。',
    status: 'beta',
    href: 'https://companion.colorloops.com',
    color: '#ff6b5b', glow: 'rgba(255,107,91,0.22)', border: 'rgba(255,107,91,0.20)', bg: 'rgba(255,107,91,0.05)',
    tag: '陪伴',
  },
  {
    icon: UtensilsCrossed,
    name: 'Snack Recommendation',
    nameCN: '零食推荐助手',
    desc: '根据你的口味偏好、心情与场景，精准推荐下一款让你上头的零食。',
    status: 'building',
    href: 'https://snack.colorloops.com',
    color: '#fbbf24', glow: 'rgba(251,191,36,0.20)', border: 'rgba(251,191,36,0.18)', bg: 'rgba(251,191,36,0.05)',
    tag: '推荐',
  },
  {
    icon: BookHeart,
    name: 'BL Culture & Content Lab',
    nameCN: 'BL 内容实验室',
    desc: 'BL 作品数据库、评分系统与 AI 推荐引擎，为同好打造专属内容空间。',
    status: 'building',
    href: 'https://bl.colorloops.com',
    color: '#f472b6', glow: 'rgba(244,114,182,0.20)', border: 'rgba(244,114,182,0.18)', bg: 'rgba(244,114,182,0.05)',
    tag: '内容',
  },
  {
    icon: GraduationCap,
    name: 'High School Major Advisor',
    nameCN: '高中选科顾问',
    desc: '结合兴趣测评、专业匹配与职业走向，智能辅助高中生选科决策。',
    status: 'concept',
    href: 'https://major.colorloops.com',
    color: '#2dd4bf', glow: 'rgba(45,212,191,0.20)', border: 'rgba(45,212,191,0.18)', bg: 'rgba(45,212,191,0.05)',
    tag: '教育',
  },
  {
    icon: Briefcase,
    name: 'College Career Advisor',
    nameCN: '大学职业规划师',
    desc: '从大学专业到职场第一份工作，AI 全程陪伴制定职业发展路径图。',
    status: 'concept',
    href: 'https://career.colorloops.com',
    color: '#a78bfa', glow: 'rgba(167,139,250,0.20)', border: 'rgba(167,139,250,0.18)', bg: 'rgba(167,139,250,0.05)',
    tag: '职业',
  },
]

function ProductCard({ p, index }: { p: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const Icon = p.icon
  const status = STATUS_CONFIG[p.status]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ height: '100%' }}
    >
      <motion.a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${p.nameCN} — ${p.desc}`}
        whileHover={{ y: -5, boxShadow: `0 24px 60px ${p.glow}` }}
        transition={{ duration: 0.22 }}
        style={{
          display: 'flex', flexDirection: 'column', height: '100%',
          padding: '1.375rem',
          borderRadius: '1rem',
          background: p.bg,
          border: `1px solid ${p.border}`,
          textDecoration: 'none',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Corner radial glow */}
        <div aria-hidden="true" style={{ position: 'absolute', top: -24, right: -24, width: 80, height: 80, background: `radial-gradient(circle, ${p.color}28 0%, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />

        {/* Top row: icon + tag + arrow */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: '0.75rem', background: `${p.color}18`, border: `1px solid ${p.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon size={22} color={p.color} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', padding: '0.18rem 0.5rem', borderRadius: '2rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(240,240,250,0.38)' }}>
              {p.tag}
            </span>
            <ArrowUpRight size={14} color="rgba(240,240,250,0.22)" />
          </div>
        </div>

        {/* Names */}
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.92rem', color: '#f0f0fa', marginBottom: '0.15rem' }}>{p.nameCN}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.28)', marginBottom: '0.7rem' }}>{p.name}</div>

        {/* Desc */}
        <p style={{ fontSize: '0.78rem', color: 'rgba(240,240,250,0.50)', lineHeight: 1.65, flex: 1 }}>{p.desc}</p>

        {/* Status row */}
        <div style={{ marginTop: '1.125rem', paddingTop: '0.875rem', borderTop: '1px solid rgba(255,255,255,0.055)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: status.dot, boxShadow: `0 0 5px ${status.dot}`, display: 'block', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: status.dot, letterSpacing: '0.06em' }}>{status.label}</span>
        </div>

        {/* Bottom accent bar on hover */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.28 }}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${p.color}, transparent)`, transformOrigin: 'left' }}
        />
      </motion.a>
    </motion.div>
  )
}

export function Products() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })

  return (
    <section
      id="products"
      ref={ref}
      aria-label="产品矩阵"
      style={{ padding: '7rem 1.5rem', background: '#080810', position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle dot grid */}
      <div aria-hidden="true" className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.28, pointerEvents: 'none' }} />
      {/* Ambient violet glow bottom-left */}
      <div aria-hidden="true" style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 500, height: 500, background: 'radial-gradient(ellipse, rgba(167,139,250,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.875rem' }}>
          <span style={{ width: 28, height: 1, background: '#ff6b5b', display: 'block' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.2em', color: '#ff6b5b', textTransform: 'uppercase' }}>Products</span>
        </motion.div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '3.5rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.07 }}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', color: '#f0f0fa', lineHeight: 1.15 }}
          >
            产品矩阵
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: '0.83rem', color: 'rgba(240,240,250,0.42)', maxWidth: '22rem', lineHeight: 1.65 }}
          >
            每一款产品都在解决一个真实问题，用 AI 的方式重新定义体验。
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: '0.875rem', alignItems: 'stretch' }}>
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} p={p} index={i} />
          ))}

          {/* Coming soon slot */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: PRODUCTS.length * 0.07 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: '2rem', borderRadius: '1rem', minHeight: 195,
              border: '1.5px dashed rgba(255,255,255,0.09)',
              background: 'rgba(255,255,255,0.018)',
              gap: '0.625rem', textAlign: 'center',
            }}
          >
            <div style={{ width: 38, height: 38, borderRadius: '0.75rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={17} color="rgba(240,240,250,0.22)" />
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '0.82rem', color: 'rgba(240,240,250,0.32)' }}>更多产品孵化中</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: 'rgba(240,240,250,0.18)', letterSpacing: '0.1em' }}>COMING SOON</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

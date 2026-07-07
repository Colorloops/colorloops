'use client'

import dynamic from 'next/dynamic'
import { useCallback, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Boxes, BrainCircuit, Orbit, Sparkles } from 'lucide-react'

const Interactive3DBackground = dynamic(
  () => import('@/components/interactive-3d-background').then((mod) => mod.Interactive3DBackground),
  {
    ssr: false,
    loading: () => <div className="interactive-3d-bg interactive-3d-bg-fallback" aria-hidden="true" />,
  },
)

const SIGNALS = [
  { icon: BrainCircuit, label: 'Companion AI', value: 'Memory aware' },
  { icon: Orbit, label: 'Recommendation OS', value: 'Taste mapped' },
  { icon: Boxes, label: 'Product Lab', value: '5 active nodes' },
]

function MagneticLink({
  href,
  children,
  primary,
}: {
  href: string
  children: React.ReactNode
  primary?: boolean
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 22 })
  const y = useSpring(my, { stiffness: 260, damping: 22 })
  const [active, setActive] = useState(false)

  const onMove = useCallback((event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((event.clientX - rect.left - rect.width / 2) * 0.28)
    my.set((event.clientY - rect.top - rect.height / 2) * 0.28)
  }, [mx, my])

  const onLeave = useCallback(() => {
    mx.set(0)
    my.set(0)
    setActive(false)
  }, [mx, my])

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={onLeave}
      className={primary ? 'magnetic-link magnetic-link-primary' : 'magnetic-link'}
      data-hot={active ? 'true' : 'false'}
    >
      <span>{children}</span>
    </motion.a>
  )
}

export function Hero() {
  return (
    <section id="hero" aria-label="Colorloops brand launch" className="hero-shell">
      <Interactive3DBackground />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-scan" aria-hidden="true" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="hero-status"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.5 }}
        >
          <span className="hero-status-dot" />
          <span>Colorloops AI · Live Signal</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
        >
          Colorloops
        </motion.h1>

        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48, duration: 0.55 }}
        >
          / 彩色循环 · Emotional AI product universe
        </motion.p>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.65 }}
        >
          一个由陪伴、推荐、内容与教育智能体组成的 AI 产品品牌。每个产品都像一枚节点，
          连接人的偏好、情绪、选择与未来。
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.76, duration: 0.55 }}
        >
          <MagneticLink href="#products" primary>
            Explore Products
            <ArrowRight size={16} />
          </MagneticLink>
          <MagneticLink href="#about">
            Brand Manifest
            <Sparkles size={15} />
          </MagneticLink>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-signal-panel"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.92, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        {SIGNALS.map((signal) => {
          const Icon = signal.icon
          return (
            <div className="hero-signal-row" key={signal.label}>
              <span className="hero-signal-icon">
                <Icon size={16} />
              </span>
              <span>
                <strong>{signal.label}</strong>
                <em>{signal.value}</em>
              </span>
            </div>
          )
        })}
      </motion.div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>scroll</span>
        <i />
      </div>
    </section>
  )
}

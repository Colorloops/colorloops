'use client'

import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu, Layers3, PenTool, Radar, Route } from 'lucide-react'

const CAPABILITIES = [
  { icon: Cpu, label: 'AI Application', text: 'LLM workflows, memory, recommendation and agentic product loops.', color: '#ff6b5b' },
  { icon: Code2, label: 'Full-stack Build', text: 'Next.js, TypeScript, API design and fast production iteration.', color: '#2dd4bf' },
  { icon: PenTool, label: 'Product Taste', text: 'From raw idea to usable interface, narrative and launch-ready experience.', color: '#a78bfa' },
]

const PRINCIPLES = [
  'Products should feel alive, not merely automated.',
  'Personalization needs memory, boundaries and taste.',
  'A brand system is a product surface, not decoration.',
  'Ship small loops, listen, then deepen the intelligence.',
]

const DIRECTIONS = [
  { label: 'AI Companion Systems', color: '#ff6b5b' },
  { label: 'Personal Recommendation Engines', color: '#fbbf24' },
  { label: 'Education & Career Decision Tools', color: '#2dd4bf' },
  { label: 'Niche Culture Product Labs', color: '#a78bfa' },
]

export function Resume() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -90px 0px' })
  const [active, setActive] = useState(0)

  return (
    <section id="resume" ref={ref} aria-label="Colorloops 创作者节点" className="brand-section builder-section">
      <div className="section-grid-bg" aria-hidden="true" />
      <div className="brand-section-inner">
        <motion.div
          className="section-eyebrow-row"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <span />
          <em>Builder Node</em>
        </motion.div>

        <div className="builder-layout">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="brand-heading">
              The builder behind
              <span> Colorloops.</span>
            </h2>
            <p className="brand-copy">
              Colorloops 是一个由独立创造者持续孵化的 AI 产品品牌。它的核心不是堆功能，
              而是把技术、情绪、审美和真实场景编织成可以长期使用的产品循环。
            </p>
            <div className="builder-console" role="presentation">
              <div className="builder-console-top">
                <i />
                <i />
                <i />
                <span>colorloops/build-system</span>
              </div>
              <div className="builder-console-body">
                {PRINCIPLES.map((line, index) => (
                  <motion.button
                    key={line}
                    type="button"
                    onClick={() => setActive(index)}
                    className={active === index ? 'is-active' : ''}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.36, delay: 0.24 + index * 0.08 }}
                  >
                    <Route size={13} />
                    <span>{line}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="builder-stack">
            {CAPABILITIES.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.article
                  key={item.label}
                  className="builder-capability"
                  style={{ '--accent': item.color } as CSSProperties}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.16 + index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5 }}
                >
                  <Icon size={19} />
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </motion.article>
              )
            })}

            <motion.div
              className="builder-radar"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: 0.48 }}
            >
              <div className="builder-radar-orbit" aria-hidden="true">
                <Radar size={52} />
              </div>
              <div>
                <span>Current vectors</span>
                <div>
                  {DIRECTIONS.map((direction) => (
                    <a key={direction.label} href="#contact" style={{ '--accent': direction.color } as CSSProperties}>
                      {direction.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

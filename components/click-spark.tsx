'use client'

import { useEffect, useRef } from 'react'

const COLORS = ['#ff6b5b', '#a78bfa', '#2dd4bf', '#fbbf24', '#a3e635']

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  age: number
  life: number
  radius: number
}

export function ClickSpark({ children }: { children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sparksRef = useRef<Spark[]>([])
  const rafRef = useRef(0)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => {
      reducedMotionRef.current = media.matches
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawn = (x: number, y: number, pointerType?: string) => {
      if (reducedMotionRef.current) return
      const count = pointerType === 'touch' ? 7 : 12
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.28
        const speed = 3.2 + Math.random() * 2.9
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: COLORS[(i + Math.floor(Math.random() * COLORS.length)) % COLORS.length],
          age: 0,
          life: 420 + Math.random() * 220,
          radius: 1.2 + Math.random() * 1.8,
        })
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      spawn(event.clientX, event.clientY, event.pointerType)
    }

    let last = performance.now()
    const draw = (now: number) => {
      const delta = Math.min(now - last, 34)
      last = now
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      sparksRef.current = sparksRef.current.filter((spark) => {
        spark.age += delta
        if (spark.age >= spark.life) return false

        const progress = spark.age / spark.life
        spark.x += spark.vx
        spark.y += spark.vy
        spark.vx *= 0.925
        spark.vy = spark.vy * 0.925 + 0.035

        ctx.save()
        ctx.globalAlpha = 1 - progress
        ctx.strokeStyle = spark.color
        ctx.lineWidth = 1.6
        ctx.shadowBlur = 12
        ctx.shadowColor = spark.color
        ctx.beginPath()
        ctx.moveTo(spark.x, spark.y)
        ctx.lineTo(spark.x - spark.vx * 2.4, spark.y - spark.vy * 2.4)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(spark.x, spark.y, spark.radius * (1 - progress * 0.45), 0, Math.PI * 2)
        ctx.fillStyle = spark.color
        ctx.fill()
        ctx.restore()

        return true
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    updateMotionPreference()
    resize()
    media.addEventListener('change', updateMotionPreference)
    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      media.removeEventListener('change', updateMotionPreference)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  return (
    <>
      {children}
      <canvas ref={canvasRef} className="click-spark-canvas" aria-hidden="true" />
    </>
  )
}

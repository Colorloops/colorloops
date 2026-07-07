'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

const SPECTRUM = ['#ff6b5b', '#a78bfa', '#2dd4bf', '#fbbf24', '#a3e635']
type PointerRef = MutableRefObject<{ x: number; y: number }>

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function ParticleField({ reducedMotion, pointer }: { reducedMotion: boolean; pointer: PointerRef }) {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = reducedMotion ? 420 : 980

  const positions = useMemo(() => {
    const data = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 4.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(THREE.MathUtils.randFloatSpread(2))
      const spiral = Math.sin(theta * 2.6) * 0.45

      data[i * 3] = Math.sin(phi) * Math.cos(theta) * radius
      data[i * 3 + 1] = Math.cos(phi) * (radius * 0.45) + spiral
      data[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius
    }
    return data
  }, [particleCount])

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) return
    pointsRef.current.rotation.y += delta * 0.045
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, pointer.current.y * 0.13, 0.035)
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(pointsRef.current.rotation.z, -pointer.current.x * 0.08, 0.035)
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        color="#9ffcff"
        size={0.026}
        opacity={0.74}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function OrbitSystem({ reducedMotion, pointer }: { reducedMotion: boolean; pointer: PointerRef }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const motionScale = reducedMotion ? 0.25 : 1
    groupRef.current.rotation.y += delta * 0.12 * motionScale
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.42 + pointer.current.y * 0.22, 0.04)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, pointer.current.x * 0.12, 0.04)
  })

  return (
    <group ref={groupRef} position={[0, 0.16, -0.15]}>
      {[2.15, 2.9, 3.65].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2 + index * 0.22, index * 0.46, index * 0.18]}>
          <torusGeometry args={[radius, 0.006, 10, 180]} />
          <meshBasicMaterial
            color={SPECTRUM[index]}
            transparent
            opacity={0.62 - index * 0.08}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {SPECTRUM.map((color, index) => {
        const angle = (index / SPECTRUM.length) * Math.PI * 2
        const radius = 2.7 + (index % 2) * 0.72
        return (
          <Float
            key={color}
            speed={reducedMotion ? 0.4 : 1.4 + index * 0.12}
            rotationIntensity={0.5}
            floatIntensity={reducedMotion ? 0.08 : 0.42}
          >
            <mesh position={[Math.cos(angle) * radius, Math.sin(angle * 1.4) * 0.36, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.045 + index * 0.006, 18, 18]} />
              <meshBasicMaterial color={color} transparent opacity={0.88} />
            </mesh>
          </Float>
        )
      })}
    </group>
  )
}

function CoreLoop({ reducedMotion, pointer }: { reducedMotion: boolean; pointer: PointerRef }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const speed = reducedMotion ? 0.12 : 0.42
    groupRef.current.rotation.y += delta * speed
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, pointer.current.y * 0.18, 0.05)
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, pointer.current.x * 0.16, 0.04)
  })

  return (
    <Float speed={reducedMotion ? 0.45 : 1.2} rotationIntensity={0.35} floatIntensity={reducedMotion ? 0.08 : 0.28}>
      <group ref={groupRef} position={[0, 1.05, -0.28]} scale={1.28}>
        <mesh>
          <torusKnotGeometry args={[0.72, 0.085, 180, 16, 2, 5]} />
          <meshStandardMaterial
            color="#f0f0fa"
            emissive="#ff6b5b"
            emissiveIntensity={0.86}
            roughness={0.22}
            metalness={0.78}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.1, 0.2]}>
          <torusGeometry args={[1.08, 0.012, 12, 160]} />
          <meshBasicMaterial color="#2dd4bf" transparent opacity={0.92} blending={THREE.AdditiveBlending} />
        </mesh>
        <mesh rotation={[0.35, Math.PI / 2, -0.28]}>
          <torusGeometry args={[1.28, 0.01, 12, 160]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.74} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>
    </Float>
  )
}

function Scene({ reducedMotion, pointer }: { reducedMotion: boolean; pointer: PointerRef }) {
  const cameraRig = useRef<THREE.Group>(null)

  useFrame(() => {
    if (!cameraRig.current) return
    cameraRig.current.rotation.y = THREE.MathUtils.lerp(cameraRig.current.rotation.y, pointer.current.x * 0.075, 0.035)
    cameraRig.current.rotation.x = THREE.MathUtils.lerp(cameraRig.current.rotation.x, -pointer.current.y * 0.05, 0.035)
  })

  return (
    <group ref={cameraRig}>
      <PerspectiveCamera makeDefault position={[0, 0.05, 6.2]} fov={46} />
      <ambientLight intensity={0.62} />
      <pointLight position={[2.4, 2.1, 3.6]} intensity={2.8} color="#ff6b5b" />
      <pointLight position={[-3.4, -1.3, 2.4]} intensity={1.9} color="#2dd4bf" />
      <pointLight position={[0.3, 2.6, -3.2]} intensity={1.7} color="#a78bfa" />
      <ParticleField reducedMotion={reducedMotion} pointer={pointer} />
      <OrbitSystem reducedMotion={reducedMotion} pointer={pointer} />
      <CoreLoop reducedMotion={reducedMotion} pointer={pointer} />
    </group>
  )
}

export function Interactive3DBackground() {
  const reducedMotion = useReducedMotion()
  const [webglReady, setWebglReady] = useState<boolean | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
      setWebglReady(Boolean(context))
    } catch {
      setWebglReady(false)
    }
  }, [])

  if (!webglReady) {
    return <div className="interactive-3d-bg interactive-3d-bg-fallback" aria-hidden="true" />
  }

  return (
    <div className="interactive-3d-bg" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Scene reducedMotion={reducedMotion} pointer={pointerRef} />
      </Canvas>
    </div>
  )
}

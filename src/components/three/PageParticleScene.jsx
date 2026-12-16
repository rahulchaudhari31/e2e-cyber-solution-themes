import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import ParticleSphere from './ParticleSphere'
import { useDeviceTier } from '../../hooks/useDeviceTier'

export default function PageParticleScene({ shapeIndex = 0, palette = 0 }) {
  const tier = useDeviceTier()
  const hostRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const node = hostRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const pageTier = useMemo(
    () => ({
      ...tier,
      particleCount: tier.lowPower ? 1000 : 2200,
      pointerEffects: false,
      bloom: false,
    }),
    [tier],
  )

  const active = tier.animated && inView && visible
  // Don't mount WebGL at all on touch/reduced-motion devices for page heroes (perf)
  const allowCanvas = !tier.reducedMotion && !tier.lowPower

  return (
    <div className="page-particle" aria-hidden="true" ref={hostRef}>
      {allowCanvas ? (
        <Canvas
          camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 100 }}
          dpr={[1, 1.25]}
          frameloop={active ? 'always' : 'demand'}
          gl={{
            alpha: true,
            antialias: false,
            stencil: false,
            powerPreference: 'low-power',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0)
            gl.toneMapping = THREE.NoToneMapping
          }}
        >
          <ParticleSphere
            key={`${shapeIndex}-${palette}`}
            tier={pageTier}
            mode="page"
            shapeIndex={shapeIndex}
            palette={palette}
            active={active}
          />
        </Canvas>
      ) : null}
    </div>
  )
}

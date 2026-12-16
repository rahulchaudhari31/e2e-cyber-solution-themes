import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import ParticleSphere from './ParticleSphere'
import { useScrollNarrative } from '../../hooks/useScrollNarrative'

export default function ParticleScene({ tier, onReady }) {
  useScrollNarrative(tier.animated)
  const hostRef = useRef(null)
  const [inView, setInView] = useState(true)
  const [visible, setVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const node = hostRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '200px 0px' },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const active = tier.animated && inView && visible

  return (
    <div className="particle-scene" aria-hidden="true" ref={hostRef}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45, near: 0.1, far: 100 }}
        dpr={[1, 1.75]}
        frameloop={active ? 'always' : 'demand'}
        gl={{
          alpha: true,
          antialias: false,
          stencil: false,
          powerPreference: tier.lowPower ? 'low-power' : 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.NoToneMapping
          onReady?.()
        }}
      >
        <ParticleSphere tier={tier} active={active} />
        {tier.bloom ? (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={0.35}
              luminanceThreshold={0.85}
              luminanceSmoothing={0.2}
              radius={0.6}
              mipmapBlur
            />
          </EffectComposer>
        ) : null}
      </Canvas>
    </div>
  )
}

import { useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import ParticleSphere from './ParticleSphere'
import { useDeviceTier } from '../../hooks/useDeviceTier'

export default function PageParticleScene({ shapeIndex = 0, palette = 0 }) {
  const tier = useDeviceTier()

  const pageTier = useMemo(
    () => ({
      ...tier,
      particleCount: tier.lowPower ? 1200 : 2600,
      pointerEffects: false,
      bloom: false,
    }),
    [tier],
  )

  return (
    <div className="page-particle" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        frameloop={tier.reducedMotion ? 'demand' : 'always'}
        gl={{
          alpha: true,
          antialias: false,
          stencil: false,
          powerPreference: tier.lowPower ? 'low-power' : 'high-performance',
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
        />
      </Canvas>
    </div>
  )
}

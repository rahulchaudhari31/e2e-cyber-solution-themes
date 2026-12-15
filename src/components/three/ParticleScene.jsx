import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import ParticleSphere from './ParticleSphere'
import { useScrollNarrative } from '../../hooks/useScrollNarrative'

export default function ParticleScene({ tier, onReady }) {
  useScrollNarrative(tier.animated)

  return (
    <div className="particle-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 100 }}
        dpr={[1, 1.75]}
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
          onReady?.()
        }}
      >
        <ParticleSphere tier={tier} />
        {tier.bloom ? (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={0.32}
              luminanceThreshold={0.28}
              luminanceSmoothing={0.7}
              mipmapBlur
            />
          </EffectComposer>
        ) : null}
      </Canvas>
    </div>
  )
}

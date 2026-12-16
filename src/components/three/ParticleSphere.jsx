import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createShapeTargets } from './shapes'
import { particleFragmentShader, particleVertexShader } from './shaders/particleShaders'
import { morphState, resetMorph } from '../../lib/scrollMorph'

export default function ParticleSphere({ tier, mode = 'home', shapeIndex = 0, palette = 0, active = true }) {
  const isPageScene = mode === 'page'
  const groupRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0, active: false })
  const mouseTarget = useRef(new THREE.Vector3(99, 99, 0))
  const worldPointer = useRef(new THREE.Vector3())
  const viewport = useThree((state) => state.viewport)
  const invalidate = useThree((state) => state.invalidate)

  const shapes = useMemo(() => createShapeTargets(tier.particleCount), [tier.particleCount])

  const geometry = useMemo(() => {
    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(shapes.sphere, 3))
    buffer.setAttribute('aTorus', new THREE.BufferAttribute(shapes.torus, 3))
    buffer.setAttribute('aLaptop', new THREE.BufferAttribute(shapes.laptop, 3))
    buffer.setAttribute('aShield', new THREE.BufferAttribute(shapes.shield, 3))
    buffer.setAttribute('aWave', new THREE.BufferAttribute(shapes.wave, 3))
    buffer.setAttribute('aRandom', new THREE.BufferAttribute(shapes.random, 1))
    buffer.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8)
    return buffer
  }, [shapes])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: isPageScene ? 1 : morphState.morph },
      uFromIndex: { value: isPageScene ? shapeIndex : morphState.fromIndex },
      uTargetIndex: { value: isPageScene ? shapeIndex : morphState.targetIndex },
      uColorBias: { value: isPageScene ? palette : morphState.palette },
      uSize: { value: isPageScene ? 24 : tier.lowPower ? 26 : 30 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: 0 },
      uReduced: { value: tier.reducedMotion ? 1 : 0 },
    }),
    [tier.lowPower, tier.reducedMotion, isPageScene, shapeIndex, palette],
  )

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: particleVertexShader,
        fragmentShader: particleFragmentShader,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [uniforms],
  )

  useEffect(() => {
    if (tier.animated) return

    if (isPageScene) {
      uniforms.uMorph.value = 1
      uniforms.uFromIndex.value = shapeIndex
      uniforms.uTargetIndex.value = shapeIndex
      uniforms.uColorBias.value = palette
    } else {
      resetMorph()
      uniforms.uMorph.value = 0
      uniforms.uFromIndex.value = 0
      uniforms.uTargetIndex.value = 1
      uniforms.uColorBias.value = 0
    }

    uniforms.uTime.value = 0
    uniforms.uMouseStrength.value = 0
    uniforms.uMouse.value.set(99, 99, 0)

    if (groupRef.current) groupRef.current.rotation.set(0, -0.25, 0)
    invalidate()
  }, [tier.animated, uniforms, invalidate, isPageScene, shapeIndex, palette])

  useEffect(() => {
    if (!tier.pointerEffects) return undefined

    const onPointerMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1
      pointer.current.active = true
    }

    const onPointerLeave = () => {
      pointer.current.active = false
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [tier.pointerEffects])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame((state, delta) => {
    if (!tier.animated || !active) return

    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uPixelRatio.value = state.gl.getPixelRatio()

    if (isPageScene) {
      uniforms.uMorph.value = 1
      uniforms.uFromIndex.value = shapeIndex
      uniforms.uTargetIndex.value = shapeIndex
      uniforms.uColorBias.value = palette
    } else {
      uniforms.uMorph.value = morphState.morph
      uniforms.uFromIndex.value = morphState.fromIndex
      uniforms.uTargetIndex.value = morphState.targetIndex
      uniforms.uColorBias.value = morphState.palette
    }

    if (groupRef.current && tier.pointerEffects && !isPageScene) {
      worldPointer.current.set(
        (pointer.current.x * viewport.width) / 2,
        (pointer.current.y * viewport.height) / 2,
        0,
      )
      groupRef.current.worldToLocal(worldPointer.current)

      if (pointer.current.active) {
        mouseTarget.current.copy(worldPointer.current)
      } else {
        mouseTarget.current.set(99, 99, 0)
      }

      uniforms.uMouse.value.lerp(mouseTarget.current, 0.14)
      uniforms.uMouseStrength.value = pointer.current.active ? 1 : 0
    }

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (isPageScene ? 0.035 : 0.055)
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.17) * (isPageScene ? 0.04 : 0.07)
    }
  })

  const desktop = viewport.width > 8

  return (
    <group
      ref={groupRef}
      position={isPageScene ? [0, 0, 0] : [desktop ? 1.85 : 0, desktop ? 0 : -0.15, 0]}
      scale={isPageScene ? 0.78 : desktop ? 1 : 0.82}
      rotation={[0, -0.25, 0]}
    >
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  )
}

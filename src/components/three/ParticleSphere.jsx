import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { createShapeTargets } from './shapes'
import { particleFragmentShader, particleVertexShader } from './shaders/particleShaders'
import { morphState, resetMorph } from '../../lib/scrollMorph'

function easeOutExpo(t) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

export default function ParticleSphere({ tier, mode = 'home', shapeIndex = 0, palette = 0, active = true }) {
  const isPageScene = mode === 'page'
  const groupRef = useRef(null)
  const introStart = useRef(null)
  const pointer = useRef({ x: 0, y: 0, active: false })
  const mouseTarget = useRef(new THREE.Vector3(99, 99, 0))
  const worldPointer = useRef(new THREE.Vector3())
  const viewport = useThree((state) => state.viewport)
  const size = useThree((state) => state.size)
  const invalidate = useThree((state) => state.invalidate)

  const desktop = size.width >= 900

  const shapes = useMemo(() => createShapeTargets(tier.particleCount), [tier.particleCount])

  const geometry = useMemo(() => {
    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(shapes.sphere, 3))
    buffer.setAttribute('aTorus', new THREE.BufferAttribute(shapes.torus, 3))
    buffer.setAttribute('aLaptop', new THREE.BufferAttribute(shapes.laptop, 3))
    buffer.setAttribute('aShield', new THREE.BufferAttribute(shapes.shield, 3))
    buffer.setAttribute('aWave', new THREE.BufferAttribute(shapes.wave, 3))
    buffer.setAttribute('aIntroOffset', new THREE.BufferAttribute(shapes.introOffset, 3))
    buffer.setAttribute('aRandom', new THREE.BufferAttribute(shapes.random, 1))
    buffer.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8)
    return buffer
  }, [shapes])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: isPageScene ? 1 : morphState.morph },
      uIntro: { value: tier.reducedMotion || isPageScene ? 1 : 0 },
      uFromIndex: { value: isPageScene ? shapeIndex : morphState.fromIndex },
      uTargetIndex: { value: isPageScene ? shapeIndex : morphState.targetIndex },
      uColorBias: { value: isPageScene ? palette : morphState.palette },
      uOpacity: { value: isPageScene ? 0.75 : desktop ? 1 : 0.5 },
      uSize: { value: 1.0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.75) },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: 0 },
      uReduced: { value: tier.reducedMotion ? 1 : 0 },
    }),
    [tier.reducedMotion, isPageScene, shapeIndex, palette, desktop],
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
    uniforms.uIntro.value = 1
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
    uniforms.uPixelRatio.value = Math.min(state.gl.getPixelRatio(), 1.75)
    uniforms.uOpacity.value = isPageScene ? 0.75 : desktop ? 1 : 0.5

    if (isPageScene || tier.reducedMotion) {
      uniforms.uIntro.value = 1
    } else {
      if (introStart.current === null) introStart.current = state.clock.elapsedTime
      const introProgress = Math.min(1, Math.max(0, (state.clock.elapsedTime - introStart.current) / 1.6))
      uniforms.uIntro.value = easeOutExpo(introProgress)
    }

    if (isPageScene) {
      uniforms.uMorph.value = 1
      uniforms.uFromIndex.value = shapeIndex
      uniforms.uTargetIndex.value = shapeIndex
      uniforms.uColorBias.value = palette
    } else {
      if (
        uniforms.uFromIndex.value !== morphState.fromIndex ||
        uniforms.uTargetIndex.value !== morphState.targetIndex
      ) {
        uniforms.uFromIndex.value = morphState.fromIndex
        uniforms.uTargetIndex.value = morphState.targetIndex
        uniforms.uMorph.value = morphState.fromIndex === morphState.targetIndex ? 1 : 0
      }
      uniforms.uMorph.value += (morphState.morph - uniforms.uMorph.value) * 0.06
      uniforms.uColorBias.value += (morphState.palette - uniforms.uColorBias.value) * 0.06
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

      uniforms.uMouse.value.lerp(mouseTarget.current, 0.08)
      const targetStrength = pointer.current.active ? 1 : 0
      uniforms.uMouseStrength.value += (targetStrength - uniforms.uMouseStrength.value) * 0.08
    }

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0015 * Math.min(delta * 60, 2)
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.17) * (isPageScene ? 0.04 : 0.05)
    }
  })

  return (
    <group
      ref={groupRef}
      position={isPageScene ? [0, 0, 0] : [desktop ? Math.min(2.05, viewport.width * 0.26) : 0, desktop ? 0 : 0.85, 0]}
      scale={isPageScene ? 0.78 : desktop ? 0.8 : 0.6}
      rotation={[0, -0.25, 0]}
    >
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  )
}

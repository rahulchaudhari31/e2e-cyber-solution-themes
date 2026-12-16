import { useEffect, useState } from 'react'

const MOBILE_UA = /Android|iPhone|iPad|iPod|Windows Phone|Mobile/i
const SOFTWARE_RENDERER = /swiftshader|software|llvmpipe|basic render|microsoft basic renderer/i

function readRenderer() {
  if (typeof document === 'undefined') return 'unknown'
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true })
    if (!gl) return 'unavailable'
    const extension = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = extension
      ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return String(renderer || 'unknown')
  } catch {
    return 'unknown'
  }
}

function detectDeviceTier() {
  if (typeof window === 'undefined') {
    return {
      mobile: false,
      touch: false,
      lowGPU: false,
      lowPower: false,
      reducedMotion: false,
      particleCount: 9000,
      pointerEffects: true,
      bloom: true,
      animated: true,
    }
  }

  const renderer = readRenderer()
  const touch = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches
  const mobile =
    MOBILE_UA.test(navigator.userAgent) ||
    (touch && Math.min(window.innerWidth, window.innerHeight) < 920)
  const lowGPU =
    SOFTWARE_RENDERER.test(renderer) ||
    renderer === 'unavailable' ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lowPower = mobile || lowGPU || touch

  return {
    mobile,
    touch,
    lowGPU,
    lowPower,
    reducedMotion,
    particleCount: lowPower ? 3500 : 9000,
    pointerEffects: !lowPower && !reducedMotion && !touch,
    bloom: !mobile && !lowPower && !reducedMotion && !touch,
    animated: !reducedMotion,
  }
}

export function useDeviceTier() {
  const [tier, setTier] = useState(detectDeviceTier)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setTier(detectDeviceTier()))
    }
    const onResize = () => {
      // re-evaluate on real breakpoint changes
      if (window.innerWidth < 1100 || tier.mobile) update()
    }
    motionQuery.addEventListener?.('change', update)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      motionQuery.removeEventListener?.('change', update)
      window.removeEventListener('resize', onResize)
    }
  }, [tier.mobile])

  return tier
}

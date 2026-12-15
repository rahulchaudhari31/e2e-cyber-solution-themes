import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { morphState, resetMorph } from '../lib/scrollMorph'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  { id: 'hero', shape: 0, palette: 0 },
  { id: 'about', shape: 1, palette: 1 },
  { id: 'services', shape: 2, palette: 0.5 },
  { id: 'work', shape: 2, palette: 0.35 },
  { id: 'process', shape: 3, palette: 0 },
  { id: 'stats', shape: 3, palette: 0.2 },
  { id: 'why-us', shape: 4, palette: 0.65 },
  { id: 'tech', shape: 4, palette: 1 },
  { id: 'contact', shape: 4, palette: 1 },
]

export function useScrollNarrative(enabled) {
  useEffect(() => {
    if (!enabled) {
      resetMorph()
      return undefined
    }

    let tween

    const activate = (index) => {
      const stage = stages[index]
      if (!stage) return

      gsap.killTweensOf(morphState)
      morphState.fromIndex = morphState.targetIndex
      morphState.targetIndex = stage.shape
      morphState.morph = morphState.fromIndex === stage.shape ? 1 : 0
      morphState.progress = index / (stages.length - 1)

      tween = gsap.to(morphState, {
        morph: 1,
        palette: stage.palette,
        duration: 1.1,
        ease: 'power2.inOut',
      })
    }

    const triggers = stages
      .map((stage, index) => {
        if (!document.getElementById(stage.id)) return null
        return ScrollTrigger.create({
          trigger: `#${stage.id}`,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => activate(index),
          onEnterBack: () => activate(index),
        })
      })
      .filter(Boolean)

    let frame = 0
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        let current = 0
        stages.forEach((stage, index) => {
          const element = document.getElementById(stage.id)
          if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.55) {
            current = index
          }
        })
        activate(current)
      })
    }

    window.addEventListener('load', refresh)
    const timer = window.setTimeout(refresh, 350)

    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      window.removeEventListener('load', refresh)
      triggers.forEach((trigger) => trigger.kill())
      gsap.killTweensOf(morphState)
      tween?.kill()
    }
  }, [enabled])
}

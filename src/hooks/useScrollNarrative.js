import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { morphState, resetMorph } from '../lib/scrollMorph'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  { id: 'hero', shape: 0, palette: 0 },
  { id: 'about', shape: 1, palette: 0.2 },
  { id: 'services', shape: 4, palette: 0.35 },
  { id: 'work', shape: 4, palette: 0.3 },
  { id: 'process', shape: 3, palette: 0.15 },
  { id: 'stats', shape: 3, palette: 0.25 },
  { id: 'why-us', shape: 3, palette: 0.2 },
  { id: 'tech', shape: 4, palette: 0.4 },
  { id: 'contact', shape: 3, palette: 0.15 },
]

export function useScrollNarrative(enabled) {
  useEffect(() => {
    if (!enabled) {
      resetMorph()
      return undefined
    }

    const activate = (index) => {
      const stage = stages[index]
      if (!stage) return

      if (morphState.targetIndex !== stage.shape) {
        morphState.fromIndex = morphState.targetIndex
        morphState.targetIndex = stage.shape
      }
      morphState.morph = 1
      morphState.palette = stage.palette
      morphState.progress = index / (stages.length - 1)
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
    }
  }, [enabled])
}

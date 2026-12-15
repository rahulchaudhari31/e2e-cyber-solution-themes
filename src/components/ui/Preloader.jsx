import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ active }) {
  const rootRef = useRef(null)
  const [visible, setVisible] = useState(true)

  useLayoutEffect(() => {
    if (active || !visible || !rootRef.current) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return undefined
    }

    const tween = gsap.to(rootRef.current, {
      autoAlpha: 0,
      yPercent: -100,
      duration: 0.8,
      ease: 'power3.inOut',
      onComplete: () => setVisible(false),
    })

    return () => tween.kill()
  }, [active, visible])

  if (!visible) return null

  return (
    <div className="preloader" ref={rootRef} role="status" aria-live="polite">
      <div className="preloader__inner">
        <span className="preloader__mark">E2E</span>
        <span className="preloader__text">Cyber Solutions</span>
      </div>
      <div className="preloader__track">
        <span className="preloader__bar" />
      </div>
    </div>
  )
}

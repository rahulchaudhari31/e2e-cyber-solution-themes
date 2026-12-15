import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export default function MagneticButton({ children, href = '#contact', className = '' }) {
  const buttonRef = useRef(null)
  const moveX = useRef(null)
  const moveY = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const button = buttonRef.current
    moveX.current = gsap.quickTo(button, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    })
    moveY.current = gsap.quickTo(button, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    })

    return () => gsap.killTweensOf(button)
  }, [])

  const handlePointerMove = (event) => {
    if (!moveX.current || !moveY.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.28
    const y = (event.clientY - rect.top - rect.height / 2) * 0.28
    moveX.current(x)
    moveY.current(y)
  }

  const handlePointerLeave = () => {
    if (!buttonRef.current) return
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.75,
      ease: 'elastic.out(1, 0.45)',
    })
  }

  return (
    <a
      ref={buttonRef}
      className={`magnetic-button ${className}`.trim()}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="magnetic-button__ring" />
      <span className="magnetic-button__label">{children}</span>
      <span className="magnetic-button__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

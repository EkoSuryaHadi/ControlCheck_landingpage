'use client'

import { useEffect } from 'react'

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    let lenisInstance: any = null
    let animId: number

    import('lenis').then(({ default: Lenis }) => {
      lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
      })

      function raf(time: number) {
        lenisInstance?.raf(time)
        animId = requestAnimationFrame(raf)
      }

      animId = requestAnimationFrame(raf)
    }).catch(() => {
      // Graceful fallback if lenis fails to load
    })

    return () => {
      if (animId) cancelAnimationFrame(animId)
      lenisInstance?.destroy()
    }
  }, [])

  return <>{children}</>
}

'use client'

import { useEffect, useState } from 'react'

export interface CapabilityInfo {
  isWebGLSupported: boolean
  isLowEnd: boolean
  prefersReducedMotion: boolean
  isMobile: boolean
  ready: boolean
}

export function useCapability(): CapabilityInfo {
  const [capability, setCapability] = useState<CapabilityInfo>({
    isWebGLSupported: true,
    isLowEnd: false,
    prefersReducedMotion: false,
    isMobile: false,
    ready: false,
  })

  useEffect(() => {
    let supported = true
    try {
      const canvas = document.createElement('canvas')
      supported = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      )
    } catch {
      supported = false
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const isMobile = window.innerWidth < 768
    const hardwareConcurrency = navigator.hardwareConcurrency || 4
    const isLowEnd = hardwareConcurrency < 4

    setCapability({
      isWebGLSupported: supported,
      isLowEnd,
      prefersReducedMotion,
      isMobile,
      ready: true,
    })
  }, [])

  return capability
}

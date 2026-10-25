'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'

const LOOK_TARGET = new THREE.Vector3()

export function ScrollRig() {
  const { camera } = useThree()
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const scrollRef = useRef({ progress: 0, targetProgress: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize -1 to 1
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll > 0) {
        scrollRef.current.targetProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useFrame(() => {
    const m = mouseRef.current
    m.x = THREE.MathUtils.lerp(m.x, m.targetX, 0.05)
    m.y = THREE.MathUtils.lerp(m.y, m.targetY, 0.05)

    const s = scrollRef.current
    s.progress = THREE.MathUtils.lerp(s.progress, s.targetProgress, 0.06)
    const p = s.progress

    // Scroll journey across the schedule:
    // top of page  -> front view of the S-curve wall (progress story)
    // mid page     -> camera drifts right and rises, revealing the Gantt floor
    // end of page  -> high, wide vantage over the whole schedule
    const targetX = -0.6 + Math.sin(p * Math.PI * 0.9) * 2.0 + m.x * 0.35
    const targetY = 1.4 + p * 2.2 + m.y * 0.25
    const targetZ = 8.6 + p * 0.8

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05)

    LOOK_TARGET.set(m.x * 0.3 + p * 0.6, -0.5 - p * 0.6, 0.6 + p * 0.8)
    camera.lookAt(LOOK_TARGET)
  })

  return null
}

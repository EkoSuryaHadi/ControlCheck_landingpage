'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ProgressCurveWall } from './ProgressCurveWall'
import { GanttFloor } from './GanttFloor'
import { ScrollRig } from './ScrollRig'
import { useCapability } from './useCapability'

export function SceneRoot() {
  const { isWebGLSupported, prefersReducedMotion, isLowEnd, isMobile, ready } = useCapability()

  if (!ready) {
    return <StaticLightBackground />
  }

  // Fallback to pure light gradient if WebGL is unsupported, reduced motion requested, or on mobile
  if (!isWebGLSupported || prefersReducedMotion || isMobile) {
    return <StaticLightBackground />
  }

  return (
    <div className="webgl-canvas-container" aria-hidden="true">
      <Canvas
        camera={{ position: [-0.6, 1.4, 8.6], fov: 45 }}
        dpr={isLowEnd ? [1, 1] : [1, 1.75]}
        gl={{
          antialias: !isLowEnd,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ pointerEvents: 'none' }}
      >
        <Suspense fallback={null}>
          {/* Soft studio lighting for the light theme */}
          <ambientLight intensity={1.1} />
          <directionalLight position={[6, 10, 8]} intensity={1.4} color="#FFFFFF" />
          <pointLight position={[-8, 2, 6]} intensity={0.8} color="#06B6D4" />

          {/* Project-controls scene: S-curve progress wall above a 3D Gantt floor */}
          <group position={[0.6, 0, 0]}>
            <ProgressCurveWall />
            <GanttFloor />
          </group>

          {/* Interactive Camera Controller */}
          <ScrollRig />
        </Suspense>
      </Canvas>

      {/* Overlay gradients keep foreground content readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/10 to-white/75" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-white/50 to-transparent" />
    </div>
  )
}

function StaticLightBackground() {
  return (
    <div className="webgl-canvas-container" aria-hidden="true">
      <div className="absolute inset-0 bg-[#FAFBFD]" />
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-200/30 to-cyan-100/30 blur-3xl" />
      <div className="absolute top-1/2 -right-32 h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-cyan-200/25 to-indigo-100/25 blur-3xl" />
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-teal-100/30 blur-3xl" />
    </div>
  )
}

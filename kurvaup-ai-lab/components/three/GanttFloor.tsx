'use client'

import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import { ACTIVITIES, CHART, FLOOR, clamp01, easeOutCubic, floorDepth, rowZ } from './scheduleData'

const BAR_H = 0.1
const BAR_D = 0.26

function statusColor(progressRatio: number, performance: number) {
  if (progressRatio >= 0.999) return '#6366F1' // complete – indigo
  if (performance < 0.9) return '#F59E0B' // behind plan – amber
  return '#0891B2' // in progress, on plan – cyan
}

function FloorGrid() {
  const geometry = useMemo(() => {
    const v: number[] = []
    const depth = floorDepth()
    // Month lines running from the wall toward the viewer
    for (let m = 0; m <= CHART.months; m++) {
      const x = CHART.xMin + ((CHART.xMax - CHART.xMin) * m) / CHART.months
      v.push(x, FLOOR.y, 0, x, FLOOR.y, depth)
    }
    // Activity row separators
    for (let r = 0; r <= ACTIVITIES.length; r++) {
      const z = FLOOR.zStart + FLOOR.rowGap * r
      v.push(CHART.xMin, FLOOR.y, z, CHART.xMax, FLOOR.y, z)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
    return g
  }, [])

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#94A3B8" transparent opacity={0.16} />
    </lineSegments>
  )
}

export function GanttFloor() {
  // Geometry anchored at its left edge so scale.x grows the bar from its start date
  const barGeo = useMemo(() => {
    const g = new THREE.BoxGeometry(1, BAR_H, BAR_D)
    g.translate(0.5, BAR_H / 2, 0)
    return g
  }, [])
  const baselineGeo = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 0.012, BAR_D + 0.06)
    g.translate(0.5, 0.006, 0)
    return g
  }, [])

  const bars = useMemo(
    () =>
      ACTIVITIES.map((a) => {
        const elapsed = clamp01((CHART.dataDate - a.start) / a.duration)
        const ratio = elapsed >= 1 ? 1 : elapsed * a.performance
        return { ...a, ratio, color: statusColor(ratio, a.performance) }
      }),
    []
  )

  const actualRefs = useRef<(THREE.Mesh | null)[]>([])
  const baseRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    bars.forEach((b, i) => {
      const reveal = easeOutCubic((t - 0.3 - i * 0.12) / 1.4)
      const base = baseRefs.current[i]
      if (base) base.scale.x = Math.max(b.duration * reveal, 0.0001)
      const act = actualRefs.current[i]
      if (act) {
        const len = b.duration * b.ratio * easeOutCubic((t - 0.8 - i * 0.12) / 1.4)
        act.scale.x = Math.max(len, 0.0001)
        act.visible = b.ratio > 0
      }
    })
  })

  const depth = floorDepth()

  return (
    <group>
      <FloorGrid />

      {/* Data date continues across the Gantt floor */}
      <Line
        points={[
          [CHART.dataDate, FLOOR.y + 0.002, 0],
          [CHART.dataDate, FLOOR.y + 0.002, depth],
        ]}
        color="#0891B2"
        lineWidth={1.5}
        dashed
        dashSize={0.08}
        gapSize={0.08}
        transparent
        opacity={0.6}
      />

      {bars.map((b, i) => {
        const z = rowZ(i)
        return (
          <group key={b.name} position={[b.start, FLOOR.y, z]}>
            {/* Baseline (planned) duration footprint */}
            <mesh
              ref={(el) => {
                baseRefs.current[i] = el
              }}
              geometry={baselineGeo}
              scale={[0.0001, 1, 1]}
            >
              <meshBasicMaterial color="#6366F1" transparent opacity={0.16} depthWrite={false} />
            </mesh>
            {/* Actual progress */}
            <mesh
              ref={(el) => {
                actualRefs.current[i] = el
              }}
              geometry={barGeo}
              scale={[0.0001, 1, 1]}
            >
              <meshStandardMaterial
                color={b.color}
                emissive={b.color}
                emissiveIntensity={0.25}
                roughness={0.4}
                metalness={0.05}
                transparent
                opacity={0.88}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

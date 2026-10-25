'use client'

import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import {
  CHART,
  MILESTONES,
  actualNorm,
  easeOutCubic,
  forecastNorm,
  plannedNorm,
  sampleCurve,
  toY,
} from './scheduleData'

const COLORS = {
  grid: '#94A3B8',
  planned: '#6366F1',
  actual: '#0891B2',
  forecast: '#F59E0B',
  variance: '#F59E0B',
}

type Line2Ref = { geometry: THREE.InstancedBufferGeometry } | null

/** Reveal a drei <Line> progressively by limiting the number of drawn segments */
function revealLine(ref: Line2Ref, segments: number, progress: number) {
  if (!ref) return
  ref.geometry.instanceCount = Math.max(1, Math.floor(segments * progress))
}

function WallGrid() {
  const geometry = useMemo(() => {
    const v: number[] = []
    // Horizontal progress lines: 0, 25, 50, 75, 100 %
    for (let i = 0; i <= 4; i++) {
      const y = toY(i / 4)
      v.push(CHART.xMin, y, 0, CHART.xMax, y, 0)
    }
    // Vertical month lines
    for (let m = 0; m <= CHART.months; m++) {
      const x = CHART.xMin + ((CHART.xMax - CHART.xMin) * m) / CHART.months
      v.push(x, CHART.yMin, 0, x, CHART.yMax, 0)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
    return g
  }, [])

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={COLORS.grid} transparent opacity={0.18} />
    </lineSegments>
  )
}

function ActualAreaFill({ materialRef }: { materialRef: React.RefObject<THREE.MeshBasicMaterial> }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    const pts = sampleCurve(actualNorm, CHART.xMin, CHART.dataDate, 60)
    shape.moveTo(CHART.xMin, CHART.yMin)
    pts.forEach(([x, y]) => shape.lineTo(x, y))
    shape.lineTo(CHART.dataDate, CHART.yMin)
    shape.closePath()
    return new THREE.ShapeGeometry(shape)
  }, [])

  return (
    <mesh geometry={geometry} position={[0, 0, -0.01]}>
      <meshBasicMaterial ref={materialRef} color={COLORS.actual} transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

export function ProgressCurveWall() {
  const SEG = 80
  const planned = useMemo(() => sampleCurve(plannedNorm, CHART.xMin, CHART.xMax, SEG), [])
  const actual = useMemo(() => sampleCurve(actualNorm, CHART.xMin, CHART.dataDate, SEG), [])
  const forecast = useMemo(() => sampleCurve(forecastNorm, CHART.dataDate, CHART.xMax, SEG), [])
  const actualCurve = useMemo(
    () => new THREE.CatmullRomCurve3(actual.map((p) => new THREE.Vector3(...p))),
    [actual]
  )

  const dataDateActualY = toY(actualNorm(CHART.dataDate))
  const dataDatePlannedY = toY(plannedNorm(CHART.dataDate))

  const plannedRef = useRef<any>(null)
  const actualRef = useRef<any>(null)
  const forecastRef = useRef<any>(null)
  const fillRef = useRef<THREE.MeshBasicMaterial>(null)
  const pulseRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const flowRef = useRef<THREE.Mesh>(null)
  const varianceRef = useRef<THREE.Group>(null)
  const milestoneRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()

    const pPlanned = easeOutCubic(t / 2.2)
    const pActual = easeOutCubic((t - 0.5) / 2)
    const pForecast = easeOutCubic((t - 2.4) / 1.2)

    revealLine(plannedRef.current, SEG, pPlanned)
    revealLine(actualRef.current, SEG, pActual)
    revealLine(forecastRef.current, SEG, pForecast)
    if (forecastRef.current) forecastRef.current.visible = pForecast > 0.001

    if (fillRef.current) fillRef.current.opacity = 0.07 * pActual

    // Data-date marker on the actual curve – breathing pulse
    if (pulseRef.current && ringRef.current) {
      const on = pActual >= 0.999 ? 1 : 0
      const s = 1 + Math.sin(t * 2.4) * 0.15
      pulseRef.current.scale.setScalar(on * s)
      const ring = (t * 0.6) % 1
      ringRef.current.scale.setScalar(on * (1 + ring * 2.2))
      ;(ringRef.current.material as THREE.MeshBasicMaterial).opacity = on * 0.45 * (1 - ring)
    }

    // Progress data travelling along the actual curve toward the data date
    if (flowRef.current) {
      const f = (t * 0.18) % 1
      const p = actualCurve.getPointAt(f)
      flowRef.current.position.copy(p)
      flowRef.current.visible = pActual >= 0.999
    }

    // Schedule variance bracket (planned vs actual at data date)
    if (varianceRef.current) {
      const v = easeOutCubic((t - 2.6) / 0.8)
      varianceRef.current.scale.set(1, Math.max(v, 0.0001), 1)
    }

    // Milestones pop in as the baseline reaches them
    milestoneRefs.current.forEach((m, i) => {
      if (!m) return
      const x = MILESTONES[i]
      const reach = (x - CHART.xMin) / (CHART.xMax - CHART.xMin)
      const pop = easeOutCubic((pPlanned - reach) * 6)
      m.scale.setScalar(pop)
      m.rotation.y = t * 0.8 + i
    })
  })

  return (
    <group>
      <WallGrid />

      {/* Data date (Today) on the wall */}
      <Line
        points={[
          [CHART.dataDate, CHART.yMin, 0.005],
          [CHART.dataDate, CHART.yMax + 0.2, 0.005],
        ]}
        color={COLORS.actual}
        lineWidth={1}
        dashed
        dashSize={0.08}
        gapSize={0.08}
        transparent
        opacity={0.55}
      />

      <ActualAreaFill materialRef={fillRef} />

      {/* Baseline (planned) S-curve */}
      <Line
        ref={plannedRef}
        points={planned}
        color={COLORS.planned}
        lineWidth={1.6}
        dashed
        dashSize={0.16}
        gapSize={0.09}
        transparent
        opacity={0.75}
      />

      {/* Actual progress S-curve */}
      <Line ref={actualRef} points={actual} color={COLORS.actual} lineWidth={3} transparent opacity={0.95} />

      {/* Forecast to completion */}
      <Line
        ref={forecastRef}
        points={forecast}
        color={COLORS.forecast}
        lineWidth={2}
        dashed
        dashSize={0.06}
        gapSize={0.07}
        transparent
        opacity={0.85}
      />

      {/* Schedule variance bracket between baseline and actual at data date */}
      <group ref={varianceRef} position={[CHART.dataDate + 0.18, dataDateActualY, 0.01]}>
        <Line
          points={[
            [0, 0, 0],
            [0, dataDatePlannedY - dataDateActualY, 0],
          ]}
          color={COLORS.variance}
          lineWidth={2}
          transparent
          opacity={0.9}
        />
        <Line
          points={[
            [-0.08, 0, 0],
            [0.08, 0, 0],
          ]}
          color={COLORS.variance}
          lineWidth={2}
        />
        <Line
          points={[
            [-0.08, dataDatePlannedY - dataDateActualY, 0],
            [0.08, dataDatePlannedY - dataDateActualY, 0],
          ]}
          color={COLORS.variance}
          lineWidth={2}
        />
      </group>

      {/* Actual progress marker at data date */}
      <group position={[CHART.dataDate, dataDateActualY, 0.02]}>
        <mesh ref={pulseRef} scale={0}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshBasicMaterial color={COLORS.actual} />
        </mesh>
        <mesh ref={ringRef} scale={0}>
          <ringGeometry args={[0.1, 0.125, 40]} />
          <meshBasicMaterial color={COLORS.actual} transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>

      {/* Flowing progress data point */}
      <mesh ref={flowRef} visible={false}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color="#22D3EE" />
      </mesh>

      {/* Baseline milestones (diamonds) */}
      {MILESTONES.map((x, i) => (
        <mesh
          key={x}
          ref={(el) => {
            milestoneRefs.current[i] = el
          }}
          position={[x, toY(plannedNorm(x)), 0.02]}
          scale={0}
        >
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color={COLORS.planned} emissive={COLORS.planned} emissiveIntensity={0.35} roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

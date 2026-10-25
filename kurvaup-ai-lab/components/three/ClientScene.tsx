'use client'

import dynamic from 'next/dynamic'

const SceneRoot = dynamic(
  () => import('./SceneRoot').then((mod) => mod.SceneRoot),
  { ssr: false }
)

export function ClientScene() {
  return <SceneRoot />
}

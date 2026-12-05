'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'

const SceneRoot = dynamic(
  () => import('./SceneRoot').then((mod) => mod.SceneRoot),
  { ssr: false }
)

export function ClientScene() {
  const pathname = usePathname()

  // Skip mounting 3D WebGL canvas on auth & admin pages
  if (pathname?.startsWith('/admin') || pathname === '/login') {
    return null
  }

  return <SceneRoot />
}

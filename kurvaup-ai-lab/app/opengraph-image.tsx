import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const alt = 'KurvaUp AI Lab: see the slip before the schedule does'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', backgroundColor: '#fff', color: '#000' }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', left: 0, top: 0 }}>
          <path d="M0 610 C 380 590, 600 330, 960 290 L 1200 285 L 1200 630 L 0 630 Z" fill="#ffc700" />
          <path d="M0 610 C 460 600, 720 370, 1070 295 L 1200 285 L 1200 630 L 0 630 Z" fill="#d4d4d4" />
          <path d="M0 610 C 300 604, 500 515, 640 438 L 640 630 L 0 630 Z" fill="#000" />
        </svg>
        <div style={{ position: 'absolute', left: 64, top: 56, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, fontWeight: 700 }}>KurvaUp AI Lab</div>
          <div style={{ marginTop: 28, width: 760, fontSize: 76, lineHeight: 1, fontWeight: 700, letterSpacing: -3 }}>
            See the slip before the schedule does
          </div>
        </div>
      </div>
    ),
    size
  )
}

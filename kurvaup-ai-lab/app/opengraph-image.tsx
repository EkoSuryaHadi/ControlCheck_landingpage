import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const alt = 'KurvaUp AI Lab — Intelligent Project Controls for Critical Operations'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#0B1120',
          backgroundColor: '#FAFBFD',
          backgroundImage:
            'linear-gradient(135deg, rgba(79,70,229,0.08), rgba(6,182,212,0.08) 52%, rgba(250,251,253,0) 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 800,
              backgroundImage: 'linear-gradient(135deg, #4F46E5, #0891B2)',
              color: '#FFFFFF',
            }}
          >
            K
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 34, fontWeight: 800, color: '#0B1120' }}>KurvaUp AI Lab</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#4F46E5', letterSpacing: 2 }}>
              OPERATIONAL PROJECT CONTROLS
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 940 }}>
          <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 800, letterSpacing: -2, color: '#0B1120' }}>
            Intelligent Project Controls for Critical Operations.
          </div>
          <div style={{ marginTop: 22, fontSize: 26, lineHeight: 1.4, color: '#475569' }}>
            Schedule slippage prediction, EVM cost forecasting, QA/QC defect intelligence, and workforce mobility for EPC teams.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            fontWeight: 600,
            color: '#64748B',
            borderTop: '1px solid #E2E8F0',
            paddingTop: 24,
          }}
        >
          <span>S-Curve Telemetry · Human-in-the-Loop Governance</span>
          <span style={{ color: '#4F46E5' }}>ai.kurvaup.com</span>
        </div>
      </div>
    ),
    size
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const TAB_PRODUCTS: Record<'scurve' | 'qaqc' | 'workforce', { href: string; label: string }> = {
  scurve: { href: '/products/epc-delay-predictor', label: 'Explore EPC Delay Predictor architecture' },
  qaqc: { href: '/products/qaqc-intelligence', label: 'Explore QualiCore AI architecture' },
  workforce: { href: '/products/manpower-mobility-management', label: 'Explore Workforce Mobility architecture' },
}

export function CockpitShowcase() {
  const [activeTab, setActiveTab] = useState<'scurve' | 'qaqc' | 'workforce'>('scurve')
  const activeProductLink = TAB_PRODUCTS[activeTab]

  return (
    <div className="relative mx-auto w-full max-w-5xl rounded-3xl border border-slate-200/90 bg-white/80 p-2.5 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:p-5">
      {/* Outer Soft Ambient Glow */}
      <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/10 via-cyan-500/10 to-teal-500/10 opacity-70 blur-2xl" />

      {/* Main Cockpit Window */}
      <div className="relative rounded-2xl border border-slate-200/70 bg-white shadow-sm overflow-hidden">
        
        {/* Cockpit Header / Titlebar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/80 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Window control dots */}
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="h-4 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-800">
                PROJECT // LNG-TERMINAL-PKG-04
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 border border-emerald-200">
                ● LIVE SYNC
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <span>AUDIT CYCLE: #1,842</span>
            <span className="text-slate-300">|</span>
            <span className="text-indigo-600 font-semibold">MODEL V4.2</span>
          </div>
        </div>

        {/* Cockpit Tab Switcher */}
        <div
          role="tablist"
          aria-label="Platform Cockpit Modules"
          className="flex border-b border-slate-200/80 bg-slate-50/50 p-1.5 sm:p-2 overflow-x-auto gap-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-scurve"
            aria-selected={activeTab === 'scurve'}
            aria-controls="panel-scurve"
            onClick={() => setActiveTab('scurve')}
            className={`shrink-0 whitespace-nowrap flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all ${
              activeTab === 'scurve'
                ? 'bg-white text-indigo-700 border border-slate-200 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            <span>01 · Schedule S-Curve & Delay Prediction</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-qaqc"
            aria-selected={activeTab === 'qaqc'}
            aria-controls="panel-qaqc"
            onClick={() => setActiveTab('qaqc')}
            className={`shrink-0 whitespace-nowrap flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all ${
              activeTab === 'qaqc'
                ? 'bg-white text-indigo-700 border border-slate-200 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
            <span>02 · QA/QC Defect Intelligence</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-workforce"
            aria-selected={activeTab === 'workforce'}
            aria-controls="panel-workforce"
            onClick={() => setActiveTab('workforce')}
            className={`shrink-0 whitespace-nowrap flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all ${
              activeTab === 'workforce'
                ? 'bg-white text-indigo-700 border border-slate-200 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            <span>03 · Workforce & Site Mobility</span>
          </button>
        </div>

        {/* Tab 1: S-Curve & Delay Predictor */}
        {activeTab === 'scurve' && (
          <div role="tabpanel" id="panel-scurve" aria-labelledby="tab-scurve" className="p-4 sm:p-6 space-y-6 bg-white">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Main S-Curve SVG Chart (2 columns) */}
              <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Project Progress S-Curve</h3>
                    <p className="text-xs text-slate-500">Earned Value (EV) vs Planned Value (PV) vs Forecast</p>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <span className="h-0.5 w-3 bg-slate-400" /> Baseline Plan
                    </span>
                    <span className="flex items-center gap-1.5 text-indigo-600 font-semibold">
                      <span className="h-0.5 w-3 bg-indigo-600" /> Actual Progress
                    </span>
                    <span className="flex items-center gap-1.5 text-amber-600 font-semibold">
                      <span className="h-0.5 w-3 border-t border-dashed border-amber-500" /> AI Forecast
                    </span>
                  </div>
                </div>

                {/* S-Curve Graphic representation */}
                <div className="relative flex flex-col sm:block h-auto sm:h-64 w-full bg-white rounded-xl border border-slate-200/70 p-2 shadow-inner">
                  {/* Inline on mobile, floating on sm+ so S-Curve is never occluded */}
                  <div className="mb-2 inline-flex self-start sm:mb-0 sm:absolute sm:right-4 sm:top-4 z-10 rounded-xl border border-amber-200 bg-amber-50/95 px-3 py-1.5 text-[11px] font-mono font-semibold text-amber-800 shadow-sm backdrop-blur">
                    ⚠ Delay Variance: +14.2 Days (Subcontractor B-08)
                  </div>
                  <svg className="w-full h-48 sm:h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lightActualGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="lightDelayZone" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#EF4444" stopOpacity="0.22" />
                      </linearGradient>
                    </defs>

                    {/* Grid Lines */}
                    {[40, 80, 120, 160].map((y) => (
                      <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                    ))}
                    {[100, 200, 300, 400].map((x) => (
                      <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#F1F5F9" />
                    ))}

                    {/* Delay Variance Shaded Zone */}
                    <path
                      d="M 280 92 C 340 70, 420 50, 490 35 L 490 70 C 420 85, 340 102, 280 92 Z"
                      fill="url(#lightDelayZone)"
                    />

                    {/* Baseline Planned S-Curve (Smooth Planned trajectory) */}
                    <path
                      d="M 10 190 C 80 185, 140 160, 220 120 C 300 80, 380 45, 490 30"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />

                    {/* Actual Earned Value S-Curve (Tracks up to Current Point W28) */}
                    <path
                      d="M 10 190 C 80 185, 140 162, 220 128 C 250 114, 265 102, 280 92 L 280 200 L 10 200 Z"
                      fill="url(#lightActualGradient)"
                    />
                    <path
                      d="M 10 190 C 80 185, 140 162, 220 128 C 250 114, 265 102, 280 92"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="3.5"
                    />

                    {/* AI Projected Slippage Trajectory */}
                    <path
                      d="M 280 92 C 340 102, 420 85, 490 70"
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />

                    {/* Today Marker */}
                    <line x1="280" y1="10" x2="280" y2="195" stroke="#4F46E5" strokeWidth="1.5" strokeDasharray="3 3" />
                    
                    {/* Critical Milestone Anchor */}
                    <circle cx="280" cy="92" r="5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="490" cy="70" r="4" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="mt-3 flex justify-between text-[11px] font-mono text-slate-500">
                  <span>Month 01 (Mobilize)</span>
                  <span>Month 04 (Civil/Piping)</span>
                  <span className="text-indigo-600 font-bold">Month 07 (Today)</span>
                  <span>Month 10 (Commissioning)</span>
                </div>
              </div>

              {/* S-Curve Telemetry Sidebar */}
              <div className="space-y-3 flex flex-col justify-between">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
                    Schedule Performance Index (SPI)
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold font-mono text-amber-600">0.94</span>
                    <span className="text-xs text-amber-700 font-mono font-medium">Behind Target (-6%)</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    Threshold warning triggered. Variance concentrated in piping spool prefabrication.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
                    Critical Path Exposure
                  </div>
                  <div className="mt-1 text-base font-bold text-slate-900">Compressor Tie-In</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Float consumed: <span className="font-mono font-semibold text-rose-600">0 days remaining</span>. Milestone turnover date is at direct risk without acceleration.
                  </p>
                </div>

                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
                  <div className="text-[10px] font-mono text-indigo-700 uppercase tracking-wider font-bold">
                    AI Mitigation Advisory
                  </div>
                  <p className="text-xs text-slate-700 mt-1.5 leading-relaxed font-medium">
                    Shift 4 welding crews from Sub-area D to Priority Tie-in B. Reallocating recovers 9 days with zero additional CAPEX.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: QA/QC Intelligence */}
        {activeTab === 'qaqc' && (
          <div role="tabpanel" id="panel-qaqc" aria-labelledby="tab-qaqc" className="p-4 sm:p-6 space-y-4 bg-white">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Total Inspections</div>
                <div className="text-2xl font-bold font-mono text-slate-900 mt-1">1,248 Records</div>
                <span className="text-xs text-emerald-600 font-mono font-semibold">99.2% Pass Rate</span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Active NCRs (Non-Conformance)</div>
                <div className="text-2xl font-bold font-mono text-amber-600 mt-1">3 Under Review</div>
                <span className="text-xs text-slate-500 font-mono">0 Critical Level-1</span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Vendor Quality Index</div>
                <div className="text-2xl font-bold font-mono text-indigo-600 mt-1">94.8 / 100</div>
                <span className="text-xs text-indigo-600/80 font-mono font-semibold">Verified Supplier Tier</span>
              </div>
            </div>

            {/* Live Inspection Records Table */}
            <div className="rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200/80 text-xs font-semibold text-slate-800 flex justify-between items-center">
                <span>Recent Quality & Inspection Signals</span>
                <span className="text-slate-500 font-mono text-[11px]">QualiCore Engine</span>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {[
                  { id: 'QA-8912', item: 'Piping Hydrotest Package 12B', result: 'PASSED', vendor: 'Apex Piping EPC', risk: 'Low' },
                  { id: 'QA-8911', item: 'Structural Bolt Torque Audit', result: 'PASSED', vendor: 'Global Steel Co.', risk: 'Low' },
                  { id: 'QA-8909', item: 'Flange Face Roughness (Area 4)', result: 'ANOMALY DETECTED', vendor: 'Subcontractor V-04', risk: 'Medium Alert' },
                  { id: 'QA-8904', item: 'Electrical Cable Tray Continuity', result: 'PASSED', vendor: 'VoltTech Systems', risk: 'Low' },
                ].map((row) => (
                  <div key={row.id} className="flex flex-wrap items-center justify-between px-4 py-3.5 gap-2 hover:bg-slate-50/50 transition">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-500 font-semibold">{row.id}</span>
                      <span className="text-slate-900 font-medium">{row.item}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-slate-500 hidden sm:inline">{row.vendor}</span>
                      <span className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                        row.result === 'PASSED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {row.result}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Workforce & Site Mobility */}
        {activeTab === 'workforce' && (
          <div role="tabpanel" id="panel-workforce" aria-labelledby="tab-workforce" className="p-4 sm:p-6 space-y-4 bg-white">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">On-Site Headcount</span>
                <div className="text-xl font-bold font-mono text-slate-900 mt-1">482 Personnel</div>
                <span className="text-xs text-indigo-600 font-mono font-semibold">100% Badged</span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Productivity Index</span>
                <div className="text-xl font-bold font-mono text-emerald-600 mt-1">94.2%</div>
                <span className="text-xs text-slate-500 font-mono">Standard Curve</span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Fatigue Risk Alert</span>
                <div className="text-xl font-bold font-mono text-emerald-600 mt-1">0 Overlimit</div>
                <span className="text-xs text-slate-500 font-mono">Safety Compliant</span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Upcoming Rotation</span>
                <div className="text-xl font-bold font-mono text-slate-900 mt-1">64 Personnel</div>
                <span className="text-xs text-blue-600 font-mono">Departs Monday</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
              <h4 className="text-xs font-bold text-slate-900 mb-3">Trade Crew Distribution & Utilization</h4>
              <div className="space-y-3">
                {[
                  { trade: 'Piping & Mechanical Fabricators', count: 164, pct: 92, status: 'Full Allocation' },
                  { trade: 'Electrical & Instrumentation Technicians', count: 112, pct: 85, status: 'Normal' },
                  { trade: 'Structural Rigging & Scaffolding', count: 126, pct: 98, status: 'Peak Demand' },
                  { trade: 'Civil & Earthworks Operations', count: 80, pct: 64, status: 'Demobilizing Phase' },
                ].map((row) => (
                  <div key={row.trade}>
                    <div className="flex justify-between text-xs text-slate-700 mb-1 font-medium">
                      <span>{row.trade} ({row.count} pax)</span>
                      <span className="font-mono text-indigo-600 font-semibold">{row.status} · {row.pct}%</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400" style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Cockpit Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/80 px-4 py-3 sm:px-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-medium">Interactive Sample Telemetry</span>
          </div>
          <Link
            href={activeProductLink.href}
            className="font-semibold text-indigo-600 transition hover:text-indigo-700 hover:underline inline-flex items-center gap-1"
          >
            <span>{activeProductLink.label}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

      </div>
    </div>
  )
}

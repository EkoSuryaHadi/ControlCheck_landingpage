'use client'

import React, { useState, useRef } from 'react'

export function Hero3DVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [activeCard, setActiveCard] = useState<string | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    // Limit rotation angle for smooth subtle 3D tilt
    const rotateY = (x / (rect.width / 2)) * 7
    const rotateX = -(y / (rect.height / 2)) * 7
    setRotate({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-2xl py-6 select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient background glow behind the 3D visual */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[360px] bg-gradient-to-tr from-blue-600/25 via-cyan-500/20 to-teal-400/10 blur-[90px] rounded-full" />

      {/* Main 3D container that tilts on hover */}
      <div
        className="relative min-h-[460px] sm:min-h-[500px] w-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ======================================================== */}
        {/* CENTER: 3D ISOMETRIC DIGITAL TWIN PLATFORM             */}
        {/* ======================================================== */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80"
          style={{
            transform: 'translate(-50%, -50%) rotateX(60deg) rotateZ(-45deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Base Platform */}
          <div className="absolute inset-0 rounded-3xl border border-cyan-500/30 bg-[#09152e]/90 shadow-[0_0_50px_rgba(0,242,254,0.25)] backdrop-blur-xl">
            {/* Grid Lines inside platform */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,242,254,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,242,254,0.12)_1px,transparent_1px)] bg-[size:24px_24px] rounded-3xl" />
            
            {/* Concentric Energy Rings */}
            <div className="absolute inset-4 rounded-2xl border border-blue-500/40 animate-pulse" />
            <div className="absolute inset-12 rounded-xl border border-cyan-400/50" />
            
            {/* Center Core Chip */}
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-xl bg-gradient-to-br from-cyan-400/40 via-blue-600/50 to-[#0B132B] border border-cyan-300 shadow-[0_0_30px_rgba(0,242,254,0.6)] flex items-center justify-center"
              style={{ transform: 'translateZ(25px)' }}
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-400 flex items-center justify-center shadow-[0_0_20px_#00F2FE]">
                <span className="text-black font-black text-sm">K</span>
              </div>
            </div>

            {/* Extruded Data Nodes */}
            <div 
              className="absolute top-6 left-6 w-8 h-8 rounded-md bg-cyan-500/30 border border-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.5)] flex items-center justify-center text-[10px] text-cyan-200"
              style={{ transform: 'translateZ(18px)' }}
            >
              EPC
            </div>
            <div 
              className="absolute top-6 right-6 w-8 h-8 rounded-md bg-blue-500/30 border border-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.5)] flex items-center justify-center text-[10px] text-blue-200"
              style={{ transform: 'translateZ(18px)' }}
            >
              QA
            </div>
            <div 
              className="absolute bottom-6 left-6 w-8 h-8 rounded-md bg-teal-500/30 border border-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.5)] flex items-center justify-center text-[10px] text-teal-200"
              style={{ transform: 'translateZ(18px)' }}
            >
              OPS
            </div>
            <div 
              className="absolute bottom-6 right-6 w-8 h-8 rounded-md bg-indigo-500/30 border border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)] flex items-center justify-center text-[10px] text-indigo-200"
              style={{ transform: 'translateZ(18px)' }}
            >
              COST
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CARD 1: 3D GANTT SCHEDULE TIMELINE (Top Left)           */}
        {/* ======================================================== */}
        <div
          onMouseEnter={() => setActiveCard('gantt')}
          onMouseLeave={() => setActiveCard(null)}
          className={`absolute left-0 sm:-left-4 top-2 sm:top-4 z-20 w-[240px] sm:w-[270px] rounded-2xl border transition-all duration-300 p-3.5 backdrop-blur-xl ${
            activeCard === 'gantt'
              ? 'border-cyan-400 bg-[#0c1833]/95 shadow-[0_0_35px_rgba(0,242,254,0.4)] scale-105'
              : 'border-cyan-500/30 bg-[#081226]/85 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            transform: 'translateZ(50px)',
          }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[11px] font-bold tracking-wide text-white">Gantt Schedule AI</span>
            </div>
            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[9px] font-semibold text-cyan-300 border border-cyan-500/40">
              Low Risk
            </span>
          </div>

          <div className="mt-2.5 space-y-2 text-[10px]">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Phase 1: Civil & Piping</span>
                <span className="text-cyan-400 font-mono">92%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full w-[92%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Phase 2: Critical Path</span>
                <span className="text-emerald-400 font-mono">+1.2d Safe</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full w-[78%]" />
              </div>
            </div>
          </div>

          <div className="mt-2.5 pt-2 border-t border-cyan-500/15 flex items-center justify-between text-[9px] text-slate-400">
            <span>EPC Delay Predictor</span>
            <span className="text-cyan-300 font-mono font-medium">99.4% on track ↗</span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CARD 2: QUALITY INSPECTION RADAR HUD (Top Right)        */}
        {/* ======================================================== */}
        <div
          onMouseEnter={() => setActiveCard('radar')}
          onMouseLeave={() => setActiveCard(null)}
          className={`absolute right-0 sm:-right-4 top-4 sm:top-6 z-20 w-[230px] sm:w-[260px] rounded-2xl border transition-all duration-300 p-3.5 backdrop-blur-xl ${
            activeCard === 'radar'
              ? 'border-cyan-400 bg-[#0c1833]/95 shadow-[0_0_35px_rgba(0,242,254,0.4)] scale-105'
              : 'border-cyan-500/30 bg-[#081226]/85 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            transform: 'translateZ(45px)',
          }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] font-bold tracking-wide text-white">Quality Radar HUD</span>
            </div>
            <span className="text-[9px] font-mono text-cyan-400 font-semibold">QualiCore</span>
          </div>

          <div className="mt-2.5 flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-full border border-cyan-500/40 bg-cyan-950/40 flex items-center justify-center overflow-hidden shrink-0">
              <div className="absolute inset-2 rounded-full border border-cyan-400/30" />
              <div className="absolute inset-4 rounded-full border border-cyan-400/20" />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/40 to-transparent rounded-full animate-spin [animation-duration:3s]" />
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#00F2FE]" />
            </div>

            <div className="space-y-1 text-[10px]">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Anomaly Rate:</span>
                <span className="text-emerald-400 font-mono font-semibold">0.04%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Inspections:</span>
                <span className="text-cyan-300 font-mono">240 Passed</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">NCR Severity:</span>
                <span className="text-slate-300 font-mono">Zero Level-1</span>
              </div>
            </div>
          </div>

          <div className="mt-2.5 pt-2 border-t border-cyan-500/15 flex items-center justify-between text-[9px] text-slate-400">
            <span>Automated AI Assurance</span>
            <span className="text-emerald-400 font-mono font-medium">99.8% Yield ↗</span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CARD 3: WORKFORCE MOBILITY MAP (Bottom Left)            */}
        {/* ======================================================== */}
        <div
          onMouseEnter={() => setActiveCard('mobility')}
          onMouseLeave={() => setActiveCard(null)}
          className={`absolute left-0 sm:left-2 bottom-6 sm:bottom-8 z-20 w-[230px] sm:w-[260px] rounded-2xl border transition-all duration-300 p-3.5 backdrop-blur-xl ${
            activeCard === 'mobility'
              ? 'border-blue-400 bg-[#0c1833]/95 shadow-[0_0_35px_rgba(37,99,235,0.4)] scale-105'
              : 'border-blue-500/30 bg-[#081226]/85 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            transform: 'translateZ(55px)',
          }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-blue-500/20">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-[11px] font-bold tracking-wide text-white">Workforce Mobility</span>
            </div>
            <span className="text-[9px] font-mono text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/30">
              Live Sites
            </span>
          </div>

          <div className="mt-2.5">
            <div className="relative h-11 w-full rounded-lg bg-blue-950/30 border border-blue-500/20 p-1 flex items-center justify-around">
              <div className="text-center">
                <div className="w-2 h-2 mx-auto rounded-full bg-cyan-400 shadow-[0_0_8px_#00F2FE]" />
                <span className="text-[8px] text-slate-400 mt-0.5 block">Site A</span>
              </div>
              <div className="h-0.5 w-6 bg-gradient-to-r from-cyan-400 to-blue-400" />
              <div className="text-center">
                <div className="w-2 h-2 mx-auto rounded-full bg-blue-400 shadow-[0_0_8px_#2563EB]" />
                <span className="text-[8px] text-slate-400 mt-0.5 block">Site B</span>
              </div>
              <div className="h-0.5 w-6 bg-gradient-to-r from-blue-400 to-indigo-400" />
              <div className="text-center">
                <div className="w-2 h-2 mx-auto rounded-full bg-indigo-400 shadow-[0_0_8px_#6366F1]" />
                <span className="text-[8px] text-slate-400 mt-0.5 block">Offshore</span>
              </div>
            </div>

            <div className="mt-2 flex justify-between text-[10px] text-slate-300">
              <span>Deployed Personnel:</span>
              <span className="text-cyan-400 font-mono font-semibold">142 Ready</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-blue-500/15 flex items-center justify-between text-[9px] text-slate-400">
            <span>Movement Readiness</span>
            <span className="text-cyan-300 font-mono font-medium">98.7% ↗</span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* CARD 4: COST & VARIANCE ANALYTICS (Bottom Right)        */}
        {/* ======================================================== */}
        <div
          onMouseEnter={() => setActiveCard('cost')}
          onMouseLeave={() => setActiveCard(null)}
          className={`absolute right-0 sm:right-2 bottom-4 sm:bottom-6 z-20 w-[240px] sm:w-[270px] rounded-2xl border transition-all duration-300 p-3.5 backdrop-blur-xl ${
            activeCard === 'cost'
              ? 'border-cyan-400 bg-[#0c1833]/95 shadow-[0_0_35px_rgba(0,242,254,0.4)] scale-105'
              : 'border-cyan-500/30 bg-[#081226]/85 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
          style={{
            transform: 'translateZ(60px)',
          }}
        >
          <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="text-[11px] font-bold tracking-wide text-white">Cost & Variance Risk</span>
            </div>
            <span className="text-[9px] font-mono text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded-full border border-cyan-500/30">
              CPI: 1.05
            </span>
          </div>

          <div className="mt-2.5">
            <div className="flex items-end justify-between h-10 px-1 gap-1.5">
              {[45, 60, 52, 75, 88, 95].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full rounded-t-sm bg-gradient-to-t from-blue-600 via-cyan-500 to-cyan-300 shadow-[0_0_8px_rgba(0,242,254,0.3)] transition-all duration-300 hover:brightness-125"
                    style={{ height: `${val}%` }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 flex justify-between text-[10px] text-slate-300">
              <span>Budget Variance:</span>
              <span className="text-emerald-400 font-mono font-semibold">+$18.4K Target</span>
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-cyan-500/15 flex items-center justify-between text-[9px] text-slate-400">
            <span>Valoris Intelligence</span>
            <span className="text-cyan-300 font-mono font-medium">Under Budget ↗</span>
          </div>
        </div>
      </div>
    </div>
  )
}

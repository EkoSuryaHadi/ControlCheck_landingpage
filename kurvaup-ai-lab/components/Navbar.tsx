'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, X, Sparkles } from 'lucide-react'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 px-4 sm:px-6 pt-3 pb-2">
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-full border transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl py-2.5 px-6'
            : 'bg-white/60 border-slate-200/60 shadow-sm backdrop-blur-md py-3.5 px-6'
        }`}
      >
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/kurvaup-logo.png"
            alt="KurvaUp AI Logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-xl object-contain shadow-sm transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600">
              KurvaUp <span className="text-xs font-semibold px-1.5 py-0.5 rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100">AI</span>
            </span>
            <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase -mt-0.5">
              Project Controls Lab
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600">
          <Link
            href="/#cockpit"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            Platform Cockpit
          </Link>
          <Link
            href="/#products"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            Engines
          </Link>
          <Link
            href="/products"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            Catalog
          </Link>
          <Link
            href="/#approach"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            Approach
          </Link>
          <Link
            href="/#case-studies"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            Case Studies
          </Link>
          <Link
            href="/about"
            className="rounded-full px-4 py-1.5 transition-colors hover:text-slate-900 hover:bg-slate-100/80"
          >
            About
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 transition"
          >
            Client Portal
          </Link>
          <Link
            href="/submit-idea"
            className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all hover:shadow-md hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles size={13} className="text-cyan-200" />
            <span>Request Briefing</span>
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden flex items-center justify-center h-9 w-9 rounded-full border border-slate-200 bg-white/80 text-slate-700 hover:bg-slate-100"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden mt-2 mx-auto max-w-7xl rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl p-4 shadow-xl flex flex-col gap-2 text-sm font-medium text-slate-700"
        >
          <Link
            href="/#cockpit"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            Platform Cockpit
          </Link>
          <Link
            href="/#products"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            Engines
          </Link>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            Product Catalog
          </Link>
          <Link
            href="/#approach"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            Engineering Approach
          </Link>
          <Link
            href="/#case-studies"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            Case Studies
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2.5 hover:bg-slate-100"
          >
            About Studio
          </Link>
          <hr className="my-1 border-slate-100" />
          <div className="flex items-center justify-between pt-1">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Client Portal
            </Link>
            <Link
              href="/submit-idea"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm"
            >
              Request Briefing ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

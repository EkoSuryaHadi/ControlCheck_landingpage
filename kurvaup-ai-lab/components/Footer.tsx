'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Footer() {
  const pathname = usePathname()

  if (pathname?.startsWith('/admin') || pathname === '/login') {
    return null
  }

  return (
    <footer className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-6 border-t border-slate-200/80">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image
            src="/kurvaup-logo.png"
            alt="KurvaUp AI Logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-contain shadow-sm"
          />
          <span className="text-sm font-bold text-slate-900">KurvaUp AI Lab</span>
          <span className="text-xs font-medium text-slate-500">· Operational Project Controls</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600"
        >
          <Link href="/products" className="transition hover:text-slate-900">
            Products
          </Link>
          <Link href="/about" className="transition hover:text-slate-900">
            About
          </Link>
          <Link href="/feedback" className="transition hover:text-slate-900">
            Feedback
          </Link>
          <Link href="/submit-idea" className="transition hover:text-slate-900">
            Request Briefing
          </Link>
          <Link href="/login" className="transition hover:text-slate-900">
            Client Portal
          </Link>
        </nav>

        <small className="text-xs font-medium text-slate-500">
          © {new Date().getFullYear()} KurvaUp AI Lab. All rights reserved.
        </small>
      </div>
    </footer>
  )
}

'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const navItems = [
  { href: '/products', label: 'Products' },
  { href: '/#approach', label: 'Approach' },
  { href: '/#scenarios', label: 'Scenarios' },
  { href: '/about', label: 'About' },
  { href: '/login', label: 'Client portal' },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isActive = (href: string) => pathname === href || Boolean(pathname?.startsWith(`${href}/`))

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white">
      <div className="shell flex items-center justify-between gap-6 py-3">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold">
          <Image src="/kurvaup-logo.png" alt="" width={44} height={44} priority className="h-11 w-11" />
          KurvaUp
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`inline-flex min-h-[44px] items-center decoration-2 underline-offset-8 hover:underline ${
                isActive(item.href) ? 'font-semibold underline' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/submit-idea" className="btn-primary px-5">
            Request briefing
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center border border-black lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="shell absolute inset-x-0 top-full flex flex-col border-b border-black bg-white pb-6 text-lg lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`border-b border-rule py-3.5 ${isActive(item.href) ? 'font-semibold' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/submit-idea" onClick={() => setOpen(false)} className="btn-primary mt-5">
            Request briefing
          </Link>
        </nav>
      )}
    </header>
  )
}

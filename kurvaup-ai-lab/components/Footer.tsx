'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/feedback', label: 'Feedback' },
  { href: '/submit-idea', label: 'Request briefing' },
  { href: '/login', label: 'Client portal' },
]

export function Footer() {
  const pathname = usePathname()

  if (pathname?.startsWith('/admin') || pathname === '/login') {
    return null
  }

  return (
    <footer className="border-t border-rule">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
        <span>© {new Date().getFullYear()} KurvaUp AI Lab</span>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-[44px] items-center hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}

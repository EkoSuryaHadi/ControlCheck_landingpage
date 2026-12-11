import './globals.css'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { AnalyticsTracker } from '@/components/AnalyticsTracker'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { ClientScene } from '@/components/three/ClientScene'
import { SmoothScroll } from '@/components/SmoothScroll'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ai.kurvaup.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'KurvaUp AI Lab | Intelligent Project Controls for Critical Operations',
    template: '%s | KurvaUp AI Lab',
  },
  description:
    'Industrial-grade AI products for EPC project controls, delay prediction, S-curve variance forecasting, QA/QC intelligence, and workforce mobility.',
  keywords: [
    'KurvaUp AI Lab',
    'Project Control AI',
    'Cost Management AI',
    'Risk Management AI',
    'EPC AI',
    'QA QC AI',
    'Schedule Optimization',
    'Project Assurance',
    'Artificial Intelligence',
    'Earned Value Management',
  ],
  authors: [{ name: 'KurvaUp AI Lab' }],
  creator: 'KurvaUp AI Lab',
  publisher: 'KurvaUp AI Lab',
  applicationName: 'KurvaUp AI Lab',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'KurvaUp AI Lab',
    title: 'KurvaUp AI Lab | Intelligent Project Controls',
    description:
      'Industrial-grade AI products for EPC project controls, delay prediction, S-curve variance forecasting, QA/QC intelligence, and workforce mobility.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'KurvaUp AI Lab',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/kurvaup-logo.png',
    shortcut: '/kurvaup-logo.png',
    apple: '/kurvaup-logo.png',
  },
  manifest: '/manifest.webmanifest',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'KurvaUp AI Lab',
  url: siteUrl,
  description:
    'AI product lab focused on practical tools for project control, cost, risk, scheduling, QA/QC, analytics, and project assurance.',
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'KurvaUp AI Lab',
  url: siteUrl,
  description:
    'Practical AI-powered products built for real-world project and engineering workflows.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="bg-[#FAFBFD] text-slate-800 antialiased selection:bg-indigo-500/20 selection:text-indigo-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <GoogleAnalytics />
        <AnalyticsTracker />
        
        {/* Dynamic 3D Scene persistent in the background */}
        <ClientScene />

        {/* Buttery Smooth Scroll */}
        <SmoothScroll>
          <div className="content-layer min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1">
              {children}
            </div>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  )
}

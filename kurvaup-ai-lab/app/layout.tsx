import './globals.css'
import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { AnalyticsTracker } from '@/components/AnalyticsTracker'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { SmoothScroll } from '@/components/SmoothScroll'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  axes: ['wdth'],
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
    <html lang="en" className={archivo.variable}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-black focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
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

        <SmoothScroll>
          <div className="min-h-screen flex flex-col">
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

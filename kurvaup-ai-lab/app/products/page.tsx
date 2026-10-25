import { ProductCard } from '@/components/ProductCard'
import { products } from '@/data/products'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'

export const metadata = {
  title: 'AI Product Catalog | KurvaUp AI Lab',
  description:
    'Explore purpose-built AI engines for project controls, EVM cost analysis, schedule delay risk prediction, and field quality inspection.',
}

export default function ProductsPage() {
  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      {/* Back button & Tag */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
        <span className="badge">
          <Sparkles size={12} className="text-indigo-500" />
          <span>{products.length} Active Engines</span>
        </span>
      </div>

      {/* Header */}
      <div className="mt-6 max-w-2xl">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-600">
          OPERATIONAL SUITE
        </p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          AI Product Catalog
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Industrial-grade decision support engines built specifically for EPC teams, schedulers, project controls managers, and site directors.
        </p>
      </div>

      {/* Product Grid */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </main>
  )
}

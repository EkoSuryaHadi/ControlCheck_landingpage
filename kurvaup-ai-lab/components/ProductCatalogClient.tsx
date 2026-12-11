'use client'

import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/data/products'

export function ProductCatalogClient({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [liveOnly, setLiveOnly] = useState(false)

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  )

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory
      const liveMatch = !liveOnly || p.availability === 'Live Demo'
      return categoryMatch && liveMatch
    })
  }, [products, selectedCategory, liveOnly])

  return (
    <div className="mt-10">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by discipline">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLiveOnly((v) => !v)}
            aria-pressed={liveOnly}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              liveOnly
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                liveOnly ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            />
            <span>Live Demo Only</span>
          </button>

          <span className="font-mono text-xs text-slate-500">
            {filtered.length} / {products.length}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard
              key={p.slug}
              product={p}
              featured={p.availability === 'Live Demo'}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-600">
            No engines match the selected category and availability filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setLiveOnly(false)
            }}
            className="btn-secondary mt-4"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}

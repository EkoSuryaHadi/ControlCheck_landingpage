'use client'

import { useMemo, useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/data/products'

const filterClass = (active: boolean) =>
  `min-h-[44px] border px-4 py-2 font-semibold transition-colors ${
    active ? 'border-black bg-black text-white' : 'border-[#767676] bg-white hover:border-black'
  }`

export function ProductCatalogClient({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [liveOnly, setLiveOnly] = useState(false)

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  )

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (selectedCategory === 'All' || p.category === selectedCategory) &&
          (!liveOnly || p.availability === 'Live Demo')
      ),
    [products, selectedCategory, liveOnly]
  )

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-y border-rule py-5">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by discipline">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={filterClass(selectedCategory === cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 font-semibold">
            <input
              type="checkbox"
              checked={liveOnly}
              onChange={(e) => setLiveOnly(e.target.checked)}
              className="h-5 w-5 accent-black"
            />
            Live demos only
          </label>
          <span aria-live="polite" className="text-mute">
            {filtered.length} of {products.length}
          </span>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-12 bg-wash p-12 text-center">
          <p>No product in this discipline has a live demo yet.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setLiveOnly(false)
            }}
            className="btn-secondary mt-5"
          >
            Show all products
          </button>
        </div>
      )}
    </div>
  )
}

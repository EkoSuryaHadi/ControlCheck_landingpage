import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Product, ProductAvailability } from '@/data/products'

function availabilityBadgeClass(availability: ProductAvailability) {
  if (availability === 'Live Demo') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  }
  if (availability === 'Private Beta') {
    return 'border-indigo-200 bg-indigo-50 text-indigo-700'
  }
  return 'border-slate-200 bg-slate-100 text-slate-600'
}

export function ProductCard({
  product,
  featured = false,
}: {
  product: Product
  featured?: boolean
}) {
  const hasLiveDemo = product.availability === 'Live Demo' && Boolean(product.demoUrl)

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
        featured
          ? 'border-indigo-300/90 shadow-md hover:shadow-lg'
          : 'border-slate-200/90 shadow-sm hover:border-indigo-300 hover:shadow-md'
      }`}
    >
      <div className="relative flex flex-col h-full justify-between">
        <div>
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="badge">{product.category}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${availabilityBadgeClass(
                product.availability
              )}`}
            >
              {product.availability === 'Live Demo' && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              )}
              {product.availability}
            </span>
          </div>

          <div className="mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 p-1.5">
            {product.screenshot ? (
              <div className="relative h-full overflow-hidden rounded-lg border border-slate-200/80 bg-white">
                <Image
                  src={product.screenshot}
                  alt={`${product.name} product screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="flex h-full flex-col rounded-lg border border-slate-200/70 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-2 w-20 rounded-full bg-indigo-500" />
                    <div className="mt-2 h-1.5 w-12 rounded-full bg-slate-200" />
                  </div>
                  <div className="h-6 w-12 rounded-lg border border-indigo-100 bg-indigo-50 flex items-center justify-center">
                    <span className="h-1.5 w-6 rounded-full bg-indigo-400" />
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="rounded-lg border border-slate-100 bg-slate-50/80 p-2">
                      <div className="h-1.5 w-8 rounded bg-slate-200" />
                      <div className="mt-2 h-3.5 w-10 rounded bg-slate-300/80" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-1 items-end gap-1.5 rounded-lg border border-slate-100 bg-slate-50/50 p-2.5">
                  {[32, 54, 42, 68, 58, 79, 72, 88, 82].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500/40 to-cyan-400/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {product.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 hover:gap-2"
          >
            <span>View Architecture</span>
            <ArrowUpRight size={16} />
          </Link>

          {hasLiveDemo ? (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
            >
              <span>Launch Demo</span>
              <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="text-xs font-mono text-slate-500">{product.status}</span>
          )}
        </div>
      </div>
    </article>
  )
}

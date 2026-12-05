import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Product } from '@/data/products'
import { getProductMedia } from '@/data/productMedia'

export function HomeProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const media = getProductMedia(product.slug)
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border bg-white/85 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${
        featured
          ? 'border-indigo-300/80 shadow-[0_12px_36px_rgba(79,70,229,0.08)] hover:shadow-[0_20px_48px_rgba(79,70,229,0.14)]'
          : 'border-slate-200/80 shadow-glass hover:shadow-glass-hover hover:border-indigo-200'
      }`}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-indigo-500/5 blur-3xl transition duration-500 group-hover:bg-indigo-500/10" />
      
      <div className="relative flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="badge">{product.category}</span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                product.status === 'Featured' ? 'text-indigo-600' : 'text-slate-500'
              }`}
            >
              {product.status === 'Featured' && <Sparkles size={13} className="text-indigo-500" />}
              {product.status}
            </span>
          </div>

          <div className="mt-5 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50/30 p-2">
            {media.screenshot ? (
              <div className="relative h-full overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
                <Image
                  src={media.screenshot}
                  alt={`${product.name} product screenshot`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent" />
              </div>
            ) : (
              <div className="flex h-full flex-col rounded-xl border border-slate-200/70 bg-white p-3.5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-2 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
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
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500/40 to-cyan-400/80 transition-all duration-300 group-hover:opacity-100"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {product.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 hover:gap-2.5"
          >
            <span>View Engine</span>
            <ArrowUpRight size={16} />
          </Link>
          <span className="text-xs font-mono text-slate-400">Audited Model</span>
        </div>
      </div>
    </article>
  )
}

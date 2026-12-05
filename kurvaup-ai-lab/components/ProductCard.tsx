import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Product } from '@/data/products'
import { getProductMedia } from '@/data/productMedia'

export function ProductCard({ product }: { product: Product }) {
  const isFeatured = product.status === 'Featured'
  const media = getProductMedia(product.slug)

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-6 backdrop-blur-xl shadow-glass transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300/80 hover:shadow-glass-hover flex flex-col justify-between">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-transparent to-cyan-50/30 opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="badge">{product.category}</span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${
              isFeatured ? 'text-indigo-600' : 'text-slate-500'
            }`}
          >
            {isFeatured && <Sparkles size={13} className="text-indigo-500" />}
            {product.status}
          </span>
        </div>

        <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50/30 p-2">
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
                <div className="h-7 w-7 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-indigo-500" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg border border-slate-100 bg-slate-50 p-2">
                    <div className="h-1.5 w-8 rounded bg-slate-200" />
                    <div className="mt-2 h-3.5 w-12 rounded bg-slate-300/80" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-1 items-end gap-1.5 rounded-lg border border-slate-100 bg-slate-50/60 p-2.5">
                {[32, 50, 42, 67, 58, 80, 72, 90].map((h, i) => (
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
        <p className="mt-2.5 min-h-[72px] text-sm leading-6 text-slate-600">
          {product.summary}
        </p>
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400 font-mono">Industrial Grade</span>
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition group-hover:gap-2.5 hover:text-indigo-700"
        >
          <span>View Engine</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  )
}

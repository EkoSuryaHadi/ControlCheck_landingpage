'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import type { Product } from '@/data/products'
import { AvailabilityTag } from '@/components/ProductCard'
import { trackEvent } from '@/lib/analytics'

function ProductPreview({ product }: { product: Product }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen])

  if (!product.screenshot) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label={`View ${product.name} screenshot full screen`}
        className="relative block w-full bg-black text-left"
      >
        <Image
          src={product.screenshot}
          alt={`${product.name} application screenshot`}
          width={1440}
          height={1080}
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="block h-auto w-full"
        />
        <span className="absolute bottom-0 right-0 inline-flex items-center gap-2 bg-white px-4 py-2.5 font-semibold">
          <Maximize2 size={16} aria-hidden="true" />
          Enlarge
        </span>
      </button>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} screenshot preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-h-[92vh] w-full max-w-6xl">
            <button
              type="button"
              autoFocus
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="absolute right-0 top-0 z-10 flex h-12 w-12 items-center justify-center bg-white"
            >
              <X size={22} />
            </button>
            <Image
              src={product.screenshot}
              alt={`${product.name} full-screen application screenshot`}
              width={1440}
              height={1080}
              sizes="95vw"
              className="max-h-[92vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  useEffect(() => {
    trackEvent('product_view', { product: product.slug, path: `/products/${product.slug}` })
  }, [product.slug])

  function handleTryFree() {
    trackEvent('try_free_click', { product: product.slug, path: `/products/${product.slug}` })
  }

  const resolvedAppUrl = product.demoUrl || product.appUrl
  const appIsReady = Boolean(resolvedAppUrl && resolvedAppUrl !== '#')

  return (
    <main id="main-content" className="text-lg">
      <section className="shell grid items-center gap-x-16 gap-y-12 py-[clamp(40px,5vw,80px)] lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Link href="/products" className="text-link">
            All products
          </Link>
          <h1 className="display mt-4 text-[clamp(38px,4.6vw,68px)]">{product.name}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <AvailabilityTag availability={product.availability} />
            <span className="text-mute">{product.category}</span>
          </div>
          <p className="mt-6 max-w-[32em] text-[clamp(18px,1.5vw,21px)]">{product.summary}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {appIsReady ? (
              <a href={resolvedAppUrl} target="_blank" rel="noreferrer" onClick={handleTryFree} className="btn-primary">
                Open live demo
              </a>
            ) : (
              <Link href={`/submit-idea?product=${product.slug}`} onClick={handleTryFree} className="btn-primary">
                Request early access
              </Link>
            )}
            <Link href={`/feedback?product=${product.slug}`} className="btn-secondary">
              Give feedback
            </Link>
          </div>
        </div>
        <ProductPreview product={product} />
      </section>

      <section className="bg-black py-[clamp(56px,7vw,96px)] text-white">
        <div className="shell grid gap-x-[clamp(40px,8vw,120px)] gap-y-12 md:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-bold leading-tight">The problem</h2>
            <p className="mt-4 text-[clamp(19px,1.6vw,22px)] leading-relaxed text-[#e2e2e2]">{product.problem}</p>
          </div>
          <div>
            <h2 className="text-[28px] font-bold leading-tight text-signal">What {product.name} does</h2>
            <p className="mt-4 text-[clamp(19px,1.6vw,22px)] leading-relaxed text-[#e2e2e2]">{product.resolution}</p>
          </div>
        </div>
      </section>

      <section className="shell py-[clamp(64px,8vw,112px)]">
        <h2 className="heading">What you can do with it</h2>
        <div className="mt-12 grid gap-x-[clamp(40px,8vw,120px)] gap-y-10 md:grid-cols-2">
          {product.features.map((feature) => (
            <div key={feature.title}>
              <h3 className="text-2xl font-bold leading-tight">{feature.title}</h3>
              <p className="mt-3 max-w-[34em] text-mute">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-wash py-[clamp(64px,8vw,112px)]">
        <div className="shell grid gap-x-14 gap-y-12 md:grid-cols-3">
          {[
            { title: 'What it reads', items: product.inputs },
            { title: 'What you get', items: product.outputs },
            { title: 'Who uses it', items: product.users },
          ].map((group) => (
            <div key={group.title}>
              <h2 className="text-2xl font-bold leading-tight">{group.title}</h2>
              <ul className="mt-5 border-t-2 border-black">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-rule py-3.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell py-[clamp(64px,8vw,112px)]">
          <h2 className="heading">Works well with</h2>
          <div className="mt-10 grid gap-x-[clamp(40px,8vw,120px)] gap-y-10 md:grid-cols-2">
            {related.map((item) => (
              <div key={item.slug}>
                <Link href={`/products/${item.slug}`} className="text-link text-2xl">
                  {item.name}
                </Link>
                <p className="mt-2 max-w-[34em] text-mute">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-signal py-[clamp(56px,7vw,96px)]">
        <div className="shell flex flex-wrap items-end justify-between gap-10">
          <h2 className="display max-w-[14em] text-[clamp(32px,4.2vw,62px)]">Try {product.name} on your own project data</h2>
          <Link href={`/submit-idea?product=${product.slug}`} className="btn-primary px-8 py-5 text-[19px]">
            Request briefing
          </Link>
        </div>
      </section>
    </main>
  )
}

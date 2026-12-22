import Image from 'next/image'
import Link from 'next/link'
import type { Product, ProductAvailability } from '@/data/products'

/** Yellow marks what can be opened right now; everything else stays quiet. */
export function AvailabilityTag({ availability }: { availability: ProductAvailability }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 text-[15px] font-semibold ${
        availability === 'Live Demo' ? 'bg-signal' : 'bg-wash'
      }`}
    >
      {availability}
    </span>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const hasLiveDemo = product.availability === 'Live Demo' && Boolean(product.demoUrl)

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/3] bg-black">
        {product.screenshot && (
          <Image
            src={product.screenshot}
            alt={`${product.name} product screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <AvailabilityTag availability={product.availability} />
        <span className="text-mute">{product.category}</span>
      </div>
      <h2 className="mt-4 text-[26px] font-bold leading-tight">{product.name}</h2>
      <p className="mt-2 text-mute">{product.summary}</p>
      <div className="mt-2 flex flex-wrap gap-x-7">
        <Link href={`/products/${product.slug}`} className="text-link">
          Details<span className="sr-only"> about {product.name}</span>
        </Link>
        {hasLiveDemo && (
          <a href={product.demoUrl} target="_blank" rel="noreferrer" className="text-link">
            Open live demo
          </a>
        )}
      </div>
    </article>
  )
}

import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { products } from '@/data/products'
import { ProductDetailClient } from '@/components/ProductDetailClient'

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = products.find((item) => item.slug === params.slug)
  if (!product) return {}

  return {
    title: `${product.name} | KurvaUp AI Lab`,
    description: product.summary,
    openGraph: {
      title: `${product.name} | KurvaUp AI Lab`,
      description: product.summary,
    },
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug)
  if (!product) notFound()

  // Find related products in same category or fallback to other engines
  let related = products.filter(
    (item) => item.slug !== product.slug && item.category === product.category
  )
  if (related.length === 0) {
    related = products.filter((item) => item.slug !== product.slug).slice(0, 2)
  }

  return <ProductDetailClient product={product} related={related} />
}

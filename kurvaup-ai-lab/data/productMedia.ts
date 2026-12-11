import { products, type ProductAvailability } from './products'

export type ProductMedia = {
  screenshot: string
  demoUrl?: string
  badge?: ProductAvailability | 'Beta' | 'Development'
}

export const productMedia: Record<string, ProductMedia> = Object.fromEntries(
  products.map((p) => [
    p.slug,
    {
      screenshot: p.screenshot,
      demoUrl: p.demoUrl || '',
      badge: p.availability,
    },
  ])
)

export function getProductMedia(slug: string): ProductMedia {
  return (
    productMedia[slug] || {
      screenshot: '',
      demoUrl: '',
      badge: 'Private Beta',
    }
  )
}

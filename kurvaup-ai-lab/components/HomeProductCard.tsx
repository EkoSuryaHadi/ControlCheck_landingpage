import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/data/products'

export function HomeProductCard({
  product,
  featured = false,
}: {
  product: Product
  featured?: boolean
}) {
  return <ProductCard product={product} featured={featured} />
}

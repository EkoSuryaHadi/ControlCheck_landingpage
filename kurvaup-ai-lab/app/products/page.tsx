import { products } from '@/data/products'
import { ProductCatalogClient } from '@/components/ProductCatalogClient'

export const metadata = {
  title: 'AI Product Catalog',
  description:
    'Explore purpose-built AI engines for project controls, EVM cost analysis, schedule delay risk prediction, and field quality inspection.',
}

export default function ProductsPage() {
  return (
    <main id="main-content" className="shell py-[clamp(48px,6vw,96px)] text-lg">
      <h1 className="display text-[clamp(40px,5.4vw,80px)]">Products</h1>
      <p className="mt-6 max-w-[34em] text-[clamp(18px,1.5vw,21px)]">
        Decision support built for EPC teams, schedulers, project controls managers and site directors.
      </p>
      <ProductCatalogClient products={products} />
    </main>
  )
}

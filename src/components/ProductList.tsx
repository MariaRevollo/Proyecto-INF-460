import { useMemo, useState } from 'react'
import { useSettings } from '../context/SettingsContext'
import { useProducts } from '../hooks/useProducts'
import type { ProductCategory } from '../services/productService'
import ProductCard from './ProductCard'
import ProductFilters, { type SortMode } from './ProductFilters'
import StatusMessage from './StatusMessage'

// Lista de productos obtenida de la API, con búsqueda y ordenamiento.
export default function ProductList({ category }: { category: ProductCategory }) {
  const { t } = useSettings()
  const { products, loading, error, reload } = useProducts(category)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortMode>('default')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = products.filter(p => `${p.title} ${p.brand ?? ''}`.toLowerCase().includes(q))
    const sorted = [...filtered]
    if (sort === 'priceAsc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'priceDesc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'rating') sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    return sorted
  }, [products, query, sort])

  return (
    <>
      <StatusMessage loading={loading} error={error} onRetry={reload} />
      {!loading && !error && (
        <>
          <ProductFilters query={query} sort={sort} onQuery={setQuery} onSort={setSort} />
          <p className="result-count">{visible.length} {t.catalog.count}</p>
          {visible.length === 0 ? (
            <p className="notice">{t.catalog.noResults}</p>
          ) : (
            <ul className="products-grid">
              {visible.map(product => (
                <li key={product.id}><ProductCard product={product} /></li>
              ))}
            </ul>
          )}
        </>
      )}
      <p className="api-note">{t.catalog.apiNote}</p>
    </>
  )
}

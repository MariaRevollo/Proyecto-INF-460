import { Star } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import type { Product } from '../types'

export default function ProductCard({ product }: { product: Product }) {
  const { t } = useSettings()
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="product-info">
        <span className="product-brand">{product.brand || 'Mobile'}</span>
        <h3>{product.title}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-bottom">
          <strong>US$ {product.price.toFixed(2)}</strong>
          <span><Star size={14} fill="currentColor" aria-hidden="true" /> {product.rating?.toFixed(1) ?? t.catalog.newItem}</span>
        </div>
      </div>
    </article>
  )
}

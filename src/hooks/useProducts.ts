import { useCallback, useEffect, useState } from 'react'
import { getProducts, type ProductCategory } from '../services/productService'
import type { Product } from '../types'

export function useProducts(category: ProductCategory) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(false)
    getProducts(category, controller.signal)
      .then(setProducts)
      .catch(err => {
        if ((err as Error).name !== 'AbortError') setError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [category, attempt])

  const reload = useCallback(() => setAttempt(n => n + 1), [])
  return { products, loading, error, reload }
}

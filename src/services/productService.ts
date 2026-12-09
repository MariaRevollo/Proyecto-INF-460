import { API_BASE } from '../config'
import type { ApiResponse, Product } from '../types'

export type ProductCategory = 'smartphones' | 'mobile-accessories'

// Obtiene productos de la API pública DummyJSON.
export async function getProducts(category: ProductCategory, signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${API_BASE}/${category}?limit=12`, { signal })
  if (!response.ok) throw new Error(`Error HTTP ${response.status}`)
  const data: ApiResponse = await response.json()
  return data.products
}

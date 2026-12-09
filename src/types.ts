export interface Product {
  id: number
  title: string
  description: string
  price: number
  thumbnail: string
  brand?: string
  rating?: number
}

export interface ApiResponse {
  products: Product[]
}

export interface Inquiry {
  id: number
  name: string
  email: string
  topic: string
  message: string
  date: string
}

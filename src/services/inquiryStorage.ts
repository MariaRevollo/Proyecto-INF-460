import type { Inquiry } from '../types'

const KEY = 'cw-inquiries'

export function loadInquiries(): Inquiry[] {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as Inquiry[]) : []
  } catch {
    return []
  }
}

export function saveInquiries(items: Inquiry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    /* almacenamiento no disponible: se ignora */
  }
}

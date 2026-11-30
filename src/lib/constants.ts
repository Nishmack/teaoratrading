export const RATE_INR_PER_AED = 23.5
export const WA_NUMBER = { IN: '918590301214', AE: '918590301214' } as const

export type Country = keyof typeof WA_NUMBER
export type ProductCategory = 'tea' | 'spices' | 'dryfruits'
export type FilterCategory = 'all' | ProductCategory

export interface PackSize {
  size: string
  price: number
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  catLabel: string
  note: string
  badge: string
  badgeGreen?: boolean
  thumb: string
  packs: PackSize[]
  image: string
}

export interface BagItem {
  id: string
  name: string
  size: string
  price: number
  qty: number
  thumb: string
}

export function formatPrice(amount: number, country: Country): string {
  return country === 'AE'
    ? `AED ${(Number(amount) / RATE_INR_PER_AED).toFixed(2)}`
    : `₹${Number(amount).toLocaleString('en-IN')}`
}
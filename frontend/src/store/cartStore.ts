import { create } from 'zustand'

interface CartItem {
  id: string
  quantity: number
  product: {
    id: string
    name: string
    slug: string
    price: number
    comparePrice?: number
    images: string[]
    color?: string
  }
}

interface CartStore {
  items: CartItem[]
  subtotal: number
  count: number
  isOpen: boolean
  setCart: (data: { items: CartItem[]; subtotal: number; count: number }) => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  subtotal: 0,
  count: 0,
  isOpen: false,

  setCart: (data) => set(data),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
}))

import { create } from 'zustand'

interface SelectedProduct {
  id: string
  name: string
  price: number
  color?: string
  quantity: number
}

interface WhatsAppStore {
  selectedProducts: SelectedProduct[]
  isOpen: boolean
  addProduct: (product: SelectedProduct) => void
  removeProduct: (id: string) => void
  clearProducts: () => void
  toggleOpen: () => void
  setOpen: (v: boolean) => void
}

export const useWhatsAppStore = create<WhatsAppStore>((set) => ({
  selectedProducts: [],
  isOpen: false,
  addProduct: (product) =>
    set((state) => {
      const exists = state.selectedProducts.find((p) => p.id === product.id)
      if (exists) {
        return {
          selectedProducts: state.selectedProducts.map((p) =>
            p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
          ),
        }
      }
      return { selectedProducts: [...state.selectedProducts, product] }
    }),
  removeProduct: (id) =>
    set((state) => ({ selectedProducts: state.selectedProducts.filter((p) => p.id !== id) })),
  clearProducts: () => set({ selectedProducts: [] }),
  toggleOpen: () => set((state) => ({ isOpen: !state.isOpen })),
  setOpen: (v) => set({ isOpen: v }),
}))

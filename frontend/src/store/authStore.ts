import { create } from 'zustand'

interface User {
  id: string
  email: string
  name: string
  role: 'CUSTOMER' | 'ADMIN'
  phone?: string
  address?: string
  city?: string
}

interface AuthStore {
  user: User | null
  token: string | null
  isLoading: boolean
  setAuth: (user: User, token: string) => void
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  isLoading: true,

  setAuth: (user, token) => {
    if (typeof window !== 'undefined') localStorage.setItem('token', token)
    set({ user, token, isLoading: false })
  },

  logout: () => {
    if (typeof window !== 'undefined') localStorage.removeItem('token')
    set({ user: null, token: null, isLoading: false })
  },

  setUser: (user) => set({ user, isLoading: false }),
}))

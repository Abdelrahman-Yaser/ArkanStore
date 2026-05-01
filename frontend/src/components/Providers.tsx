'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { authApi, cartApi } from '@/lib/api'
import { CartDrawer } from './cart/CartDrawer'
import { WhatsAppButton } from './ui/WhatsAppButton'
import { I18nProvider } from '@/lib/i18n'

export function Providers({ children }: { children: React.ReactNode }) {
  const { token, setUser, logout } = useAuthStore()
  const { setCart } = useCartStore()

  useEffect(() => {
    if (token) {
      authApi.me()
        .then(res => setUser(res.data))
        .catch(() => logout())
      cartApi.get()
        .then(res => setCart(res.data))
        .catch(() => {})
    }
  }, [token])

  return (
    <I18nProvider>
      {children}
      <CartDrawer />
      <WhatsAppButton />
    </I18nProvider>
  )
}

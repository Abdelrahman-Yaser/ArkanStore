'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { ordersApi } from '@/lib/api'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, setCart } = useCartStore()
  const { user } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    notes: '',
  })

  if (!user) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
          <h2 className="font-display text-2xl mb-4">Please Login to Checkout</h2>
          <Link href="/auth/login" className="btn-primary">Login</Link>
        </div>
        <Footer />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-xl mx-auto px-4 py-20 text-center">
          <h2 className="font-display text-2xl mb-4">Your cart is empty</h2>
          <Link href="/" className="btn-primary">Continue Shopping</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await ordersApi.create({
        address: form.address,
        city: form.city,
        phone: form.phone,
        notes: form.notes,
      })
      setCart({ items: [], subtotal: 0, count: 0 })
      router.push(`/orders/${res.data.id}?success=1`)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="font-display text-3xl mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Order Form */}
          <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 border border-border">
            <h2 className="font-display text-xl mb-4">Shipping Information</h2>
            {error && <p className="bg-red-50 text-red-600 text-sm p-3 border border-red-200">{error}</p>}

            <div>
              <label className="block text-xs font-bold tracking-widest uppercase mb-1">Full Name</label>
              <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase mb-1">Phone Number</label>
              <input className="input-field" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required placeholder="03XX-XXXXXXX" />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase mb-1">City</label>
              <input className="input-field" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} required placeholder="Karachi, Lahore, Islamabad..." />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase mb-1">Full Address</label>
              <textarea className="input-field resize-none" rows={3} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required placeholder="House/Flat No, Street, Area..." />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase mb-1">Order Notes (Optional)</label>
              <textarea className="input-field resize-none" rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any special instructions..." />
            </div>

            <div className="bg-surface border border-border p-4 text-sm text-muted">
              <p className="font-bold text-dark mb-1">Payment: Cash on Delivery</p>
              <p>Pay when your order arrives at your doorstep.</p>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full text-center text-sm py-4 disabled:opacity-60">
              {loading ? 'Placing Order...' : `Place Order – Rs.${subtotal.toLocaleString()}`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white p-6 border border-border h-fit">
            <h2 className="font-display text-xl mb-4">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 py-3 border-b border-border last:border-0">
                  <div className="w-16 h-16 bg-surface flex-shrink-0">
                    {item.product.images?.[0] && (
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{item.product.name}</p>
                    {item.product.color && <p className="text-xs text-muted">{item.product.color}</p>}
                    <p className="text-xs text-muted">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">Rs.{(item.product.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>Rs.{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border mt-2">
                <span>Total</span>
                <span>Rs.{subtotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

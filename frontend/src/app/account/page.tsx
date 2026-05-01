'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { useAuthStore } from '@/store/authStore'
import { usersApi, ordersApi } from '@/lib/api'

export default function AccountPage() {
  const router = useRouter()
  const { user, setUser, logout } = useAuthStore()
  const [orders, setOrders] = useState<any[]>([])
  const [tab, setTab] = useState<'orders' | 'profile'>('orders')
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '' })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return }
    setForm({ name: user.name || '', phone: user.phone || '', address: user.address || '', city: user.city || '' })
    ordersApi.getAll().then(res => setOrders(res.data)).catch(() => {})
  }, [user])

  if (!user) return null

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await usersApi.updateProfile(form)
      setUser({ ...user, ...res.data })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch {}
    setSaving(false)
  }

  const STATUS_COLORS: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700',
    CONFIRMED: 'bg-blue-100 text-blue-700',
    PROCESSING: 'bg-purple-100 text-purple-700',
    SHIPPED: 'bg-indigo-100 text-indigo-700',
    DELIVERED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl">My Account</h1>
            <p className="text-muted text-sm mt-1">{user.email}</p>
          </div>
          <button onClick={logout} className="btn-outline text-sm px-4 py-2">Logout</button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mb-8">
          {(['orders', 'profile'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-3 text-sm font-bold tracking-widest capitalize transition-colors ${tab === t ? 'border-b-2 border-primary-500 text-primary-500' : 'text-muted hover:text-dark'}`}
            >
              {t === 'orders' ? 'My Orders' : 'Profile'}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white border border-border p-12 text-center">
                <p className="text-muted mb-4">No orders yet</p>
                <Link href="/" className="btn-primary text-sm">Start Shopping</Link>
              </div>
            ) : orders.map(order => (
              <Link key={order.id} href={`/orders/${order.id}`} className="block bg-white border border-border p-5 hover:border-primary-500 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-sm">Order #{order.orderNumber.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-muted">{new Date(order.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-700'}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">{order.items?.length} item(s)</span>
                  <span className="font-bold">Rs.{order.total?.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <form onSubmit={handleSave} className="bg-white border border-border p-6 space-y-5 max-w-lg">
            <h2 className="font-display text-xl mb-2">Edit Profile</h2>
            {[
              { label: 'Full Name', key: 'name', type: 'text' },
              { label: 'Phone Number', key: 'phone', type: 'tel' },
              { label: 'City', key: 'city', type: 'text' },
              { label: 'Address', key: 'address', type: 'text' },
            ].map(({ label, key, type }) => (
              <div key={key}>
                <label className="block text-xs font-bold tracking-widest uppercase mb-1">{label}</label>
                <input
                  type={type}
                  className="input-field"
                  value={(form as any)[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            <button type="submit" disabled={saving} className="btn-primary w-full text-center text-sm py-3 disabled:opacity-60">
              {saved ? '✓ Saved!' : saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}
      </div>
      <Footer />
    </div>
  )
}

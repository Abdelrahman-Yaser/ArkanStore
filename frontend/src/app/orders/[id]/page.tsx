'use client'

import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ordersApi } from '@/lib/api'

const STATUS_STEPS = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED']

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const searchParams = useSearchParams()
  const success = searchParams.get('success')
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersApi.getOne(id as string)
      .then(res => setOrder(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  )

  if (!order) return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-2xl mb-4">Order Not Found</h2>
        <Link href="/account" className="btn-primary">My Orders</Link>
      </div>
      <Footer />
    </div>
  )

  const currentStep = STATUS_STEPS.indexOf(order.status)

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 mb-8 flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-bold">Order Placed Successfully!</p>
              <p className="text-sm">We'll confirm your order shortly. Expected delivery: 2-4 business days.</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl">Order #{order.orderNumber?.slice(-8).toUpperCase()}</h1>
            <p className="text-muted text-sm">{new Date(order.createdAt).toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <span className={`text-xs font-bold px-3 py-1.5 ${STATUS_COLORS[order.status]}`}>{order.status}</span>
        </div>

        {/* Progress tracker */}
        {order.status !== 'CANCELLED' && (
          <div className="bg-white border border-border p-6 mb-6">
            <div className="flex items-center">
              {STATUS_STEPS.map((step, i) => (
                <div key={step} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i <= currentStep ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                      {i < currentStep ? '✓' : i + 1}
                    </div>
                    <p className={`text-xs mt-1 text-center max-w-[60px] leading-tight ${i <= currentStep ? 'text-primary-500 font-bold' : 'text-muted'}`}>
                      {step.charAt(0) + step.slice(1).toLowerCase()}
                    </p>
                  </div>
                  {i < STATUS_STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 ${i < currentStep ? 'bg-primary-500' : 'bg-gray-200'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Shipping info */}
          <div className="bg-white border border-border p-5">
            <h3 className="font-bold text-sm tracking-widest uppercase mb-3">Shipping To</h3>
            <p className="text-sm">{order.address}</p>
            <p className="text-sm">{order.city}</p>
            <p className="text-sm text-muted">{order.phone}</p>
            {order.notes && <p className="text-xs text-muted mt-2 italic">Note: {order.notes}</p>}
          </div>
          {/* Payment */}
          <div className="bg-white border border-border p-5">
            <h3 className="font-bold text-sm tracking-widest uppercase mb-3">Payment</h3>
            <p className="text-sm font-bold">Cash on Delivery</p>
            <div className="mt-3 space-y-1 text-sm text-muted">
              <div className="flex justify-between"><span>Subtotal</span><span>Rs.{order.total?.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">FREE</span></div>
              <div className="flex justify-between font-bold text-dark pt-1 border-t border-border mt-1"><span>Total</span><span>Rs.{order.total?.toLocaleString()}</span></div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white border border-border p-5">
          <h3 className="font-bold text-sm tracking-widest uppercase mb-4">Items Ordered</h3>
          <div className="space-y-4">
            {order.items?.map((item: any) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="w-16 h-16 bg-surface flex-shrink-0">
                  {item.product.images?.[0] && <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1">
                  <Link href={`/products/${item.product.slug}`} className="text-sm font-bold hover:text-primary-500">{item.product.name}</Link>
                  {item.product.color && <p className="text-xs text-muted">{item.product.color}</p>}
                  <p className="text-xs text-muted">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-bold">Rs.{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <Link href="/account" className="btn-outline text-sm px-4 py-2">← My Orders</Link>
          <Link href="/" className="btn-primary text-sm px-4 py-2">Continue Shopping</Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}

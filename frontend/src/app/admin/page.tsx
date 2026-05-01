'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ordersApi } from '@/lib/api'

interface Stats {
  totalOrders: number
  totalRevenue: number
  totalUsers: number
  totalProducts: number
  recentOrders: any[]
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersApi.adminStats()
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const STAT_CARDS = [
    { label: 'Total Orders', value: stats?.totalOrders ?? 0, href: '/admin/orders', color: 'bg-blue-50 text-blue-700', icon: '📦' },
    { label: 'Total Revenue', value: `Rs.${(stats?.totalRevenue ?? 0).toLocaleString()}`, href: '/admin/orders', color: 'bg-green-50 text-green-700', icon: '💰' },
    { label: 'Customers', value: stats?.totalUsers ?? 0, href: '/admin/users', color: 'bg-purple-50 text-purple-700', icon: '👥' },
    { label: 'Products', value: stats?.totalProducts ?? 0, href: '/admin/products', color: 'bg-amber-50 text-amber-700', icon: '👔' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl">Dashboard</h1>
        <p className="text-muted text-sm mt-1">{new Date().toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STAT_CARDS.map(card => (
          <Link key={card.label} href={card.href} className="bg-white border border-border p-5 hover:border-primary-500 transition-colors">
            <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center text-lg mb-3`}>
              {card.icon}
            </div>
            <p className="text-2xl font-bold font-display">{card.value}</p>
            <p className="text-muted text-xs mt-1">{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-border">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-display text-lg">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-primary-500 hover:underline">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-xs font-bold tracking-widest uppercase text-muted">
              <tr>
                {['Order', 'Customer', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-5 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats?.recentOrders?.map(order => (
                <tr key={order.id} className="hover:bg-surface transition-colors">
                  <td className="px-5 py-3 font-mono text-xs">#{order.orderNumber?.slice(-8).toUpperCase()}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium">{order.user?.name}</p>
                    <p className="text-xs text-muted">{order.user?.email}</p>
                  </td>
                  <td className="px-5 py-3 font-bold">Rs.{order.total?.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-bold px-2 py-1 ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                  </td>
                  <td className="px-5 py-3 text-muted text-xs">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!stats?.recentOrders || stats.recentOrders.length === 0) && (
            <p className="text-center text-muted py-10">No orders yet</p>
          )}
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ordersApi } from '@/lib/api'

const STATUSES = ['', 'PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  const load = () => {
    setLoading(true)
    ordersApi.adminGetAll({ page, limit: 20, status: status || undefined })
      .then(res => { setOrders(res.data.data); setTotal(res.data.meta.total) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [page, status])

  const updateStatus = async (id: string, newStatus: string) => {
    setUpdating(id)
    try {
      await ordersApi.adminUpdateStatus(id, newStatus)
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o))
    } catch {}
    setUpdating(null)
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl">Orders</h1>
          <p className="text-muted text-sm">{total} total orders</p>
        </div>
        <select value={status} onChange={e => { setStatus(e.target.value); setPage(1) }}
          className="border border-border px-4 py-2 text-sm focus:outline-none focus:border-primary-500">
          {STATUSES.map(s => <option key={s} value={s}>{s || 'All Statuses'}</option>)}
        </select>
      </div>

      <div className="bg-white border border-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-xs font-bold tracking-widest uppercase text-muted">
              <tr>
                {['Order #', 'Customer', 'Items', 'Total', 'City', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr><td colSpan={8} className="text-center py-12 text-muted">Loading...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-12 text-muted">No orders found</td></tr>
              ) : orders.map(order => (
                <tr key={order.id} className="hover:bg-surface transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">#{order.orderNumber?.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-sm">{order.user?.name}</p>
                    <p className="text-xs text-muted">{order.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-center">{order.items?.length}</td>
                  <td className="px-4 py-3 font-bold">Rs.{order.total?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-muted">{order.city}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                  </td>
                  <td className="px-4 py-3 text-muted text-xs whitespace-nowrap">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <select
                      value={order.status}
                      disabled={updating === order.id}
                      onChange={e => updateStatus(order.id, e.target.value)}
                      className="border border-border text-xs px-2 py-1 focus:outline-none focus:border-primary-500 disabled:opacity-50"
                    >
                      {STATUSES.filter(Boolean).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > 20 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <p className="text-sm text-muted">Showing {(page - 1) * 20 + 1}–{Math.min(page * 20, total)} of {total}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1 text-sm border border-border hover:border-primary-500 disabled:opacity-40 transition-colors">←</button>
              <button onClick={() => setPage(p => p + 1)} disabled={page * 20 >= total}
                className="px-3 py-1 text-sm border border-border hover:border-primary-500 disabled:opacity-40 transition-colors">→</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

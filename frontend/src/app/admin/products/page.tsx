'use client'

import { useState, useEffect } from 'react'
import { productsApi, categoriesApi } from '@/lib/api'

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: '', slug: '', description: '', price: '', comparePrice: '',
    color: '', brand: '', fabric: '', categoryId: '', inStock: true, stockCount: '0',
    tags: '', featured: false,
  })

  const load = () => {
    setLoading(true)
    productsApi.getAll({ page, limit: 20 })
      .then(res => { setProducts(res.data.data); setTotal(res.data.meta.total) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [page])
  useEffect(() => { categoriesApi.getAll().then(res => setCategories(res.data)).catch(() => {}) }, [])

  const openEdit = (product: any) => {
    setEditing(product)
    setForm({
      name: product.name, slug: product.slug,
      description: product.description || '', price: String(product.price),
      comparePrice: String(product.comparePrice || ''), color: product.color || '',
      brand: product.brand || '', fabric: product.fabric || '',
      categoryId: product.categoryId, inStock: product.inStock,
      stockCount: String(product.stockCount), tags: (product.tags || []).join(', '),
      featured: product.featured,
    })
    setShowForm(true)
  }

  const openCreate = () => {
    setEditing(null)
    setForm({ name: '', slug: '', description: '', price: '', comparePrice: '', color: '', brand: '', fabric: '', categoryId: categories[0]?.id || '', inStock: true, stockCount: '0', tags: '', featured: false })
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      ...form, price: +form.price,
      comparePrice: form.comparePrice ? +form.comparePrice : undefined,
      stockCount: +form.stockCount,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    }
    try {
      if (editing) await productsApi.update(editing.id, payload)
      else await productsApi.create(payload)
      setShowForm(false)
      load()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error saving product')
    }
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    setDeleting(id)
    try { await productsApi.delete(id); load() } catch {}
    setDeleting(null)
  }

  const autoSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl">Products</h1>
          <p className="text-muted text-sm">{total} total products</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm px-4 py-2">+ Add Product</button>
      </div>

      {/* Product Table */}
      <div className="bg-white border border-border">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-xs font-bold tracking-widest uppercase text-muted">
              <tr>
                {['Product', 'Category', 'Price', 'Compare', 'Stock', 'Featured', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr><td colSpan={7} className="text-center py-12 text-muted">Loading...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-muted">No products yet</td></tr>
              ) : products.map(p => (
                <tr key={p.id} className="hover:bg-surface transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium">{p.name}</p>
                    {p.color && <p className="text-xs text-muted">{p.color}</p>}
                  </td>
                  <td className="px-4 py-3 text-muted">{p.category?.name}</td>
                  <td className="px-4 py-3 font-bold">Rs.{p.price?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-muted line-through text-xs">{p.comparePrice ? `Rs.${p.comparePrice.toLocaleString()}` : '-'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-1 ${p.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.inStock ? `In Stock (${p.stockCount})` : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3">{p.featured ? '⭐' : '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(p)} className="text-xs border border-border px-2 py-1 hover:border-primary-500 hover:text-primary-500 transition-colors">Edit</button>
                      <button onClick={() => handleDelete(p.id)} disabled={deleting === p.id}
                        className="text-xs border border-red-200 text-red-500 px-2 py-1 hover:bg-red-50 transition-colors disabled:opacity-40">
                        {deleting === p.id ? '...' : 'Del'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {total > 20 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <p className="text-sm text-muted">Page {page} of {Math.ceil(total / 20)}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 text-sm border border-border hover:border-primary-500 disabled:opacity-40">←</button>
              <button onClick={() => setPage(p => p + 1)} disabled={page * 20 >= total} className="px-3 py-1 text-sm border border-border hover:border-primary-500 disabled:opacity-40">→</button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto py-8 px-4">
          <div className="bg-white w-full max-w-2xl p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl">{editing ? 'Edit Product' : 'New Product'}</h2>
              <button onClick={() => setShowForm(false)} className="text-muted hover:text-dark text-xl">×</button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Product Name *</label>
                  <input className="input-field" required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value, slug: autoSlug(e.target.value) })} />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Slug *</label>
                  <input className="input-field" required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Price (Rs.) *</label>
                  <input type="number" className="input-field" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Compare Price (Rs.)</label>
                  <input type="number" className="input-field" value={form.comparePrice} onChange={e => setForm({ ...form, comparePrice: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Category *</label>
                  <select className="input-field" required value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })}>
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Color</label>
                  <input className="input-field" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Brand</label>
                  <input className="input-field" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Stock Count</label>
                  <input type="number" className="input-field" value={form.stockCount} onChange={e => setForm({ ...form, stockCount: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Description</label>
                  <textarea className="input-field resize-none" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold tracking-widest uppercase mb-1">Tags (comma-separated)</label>
                  <input className="input-field" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="men, unstitched, suit" />
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.inStock} onChange={e => setForm({ ...form, inStock: e.target.checked })} />
                    <span className="text-sm">In Stock</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} />
                    <span className="text-sm">Featured</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="btn-primary text-sm px-6 py-2.5 disabled:opacity-60">
                  {saving ? 'Saving...' : editing ? 'Update Product' : 'Create Product'}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline text-sm px-6 py-2.5">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

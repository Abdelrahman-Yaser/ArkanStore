'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { productsApi } from '@/lib/api'
import { ProductCard } from '@/components/product/ProductCard'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    productsApi.getAll({ search: q, limit: 48 })
      .then(res => { setProducts(res.data.data); setTotal(res.data.meta.total) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [q])

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl">Search Results</h1>
          {q && <p className="text-muted mt-1">"{q}" – {total} result{total !== 1 ? 's' : ''}</p>}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted text-lg mb-4">No products found for "{q}"</p>
            <p className="text-sm text-muted">Try different keywords or browse our collections</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}

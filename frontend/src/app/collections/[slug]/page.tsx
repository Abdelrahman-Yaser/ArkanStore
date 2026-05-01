'use client'
import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ProductGrid } from '@/components/product/ProductGrid'
import { productsApi, categoriesApi } from '@/lib/api'

const COLLECTION_NAMES: Record<string, string> = {
  'new-in': 'New In',
  'summer-collection-25': "Summer Collection '25",
  'premium-light': 'Mannova Premium Light',
  'bonanza-satrangi': 'Bonanza Satrangi',
  'wash-wear': 'Wash & Wear',
  'mannova-premium-wash-wear': 'Elite Class Premium Wash & Wear',
}

const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Latest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
]

export default function CollectionPage() {
  const params = useParams()
  const slug = params.slug as string
  const router = useRouter()

  const [products, setProducts] = useState<any[]>([])
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('createdAt')
  const [page, setPage] = useState(1)

  const collectionName = COLLECTION_NAMES[slug] || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  useEffect(() => {
    setLoading(true)
    productsApi
      .getAll({ category: slug, sort, page, limit: 24 })
      .then((res) => {
        setProducts(res.data.data)
        setMeta(res.data.meta)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [slug, sort, page])

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="font-display text-4xl font-bold text-dark">{collectionName}</h1>
          <nav className="mt-3 text-sm text-muted flex items-center justify-center gap-2">
            <a href="/" className="hover:text-primary-500 transition-colors">Home</a>
            <span>›</span>
            <span>All collections</span>
            <span>›</span>
            <span className="text-dark">{collectionName}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filter bar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
          <p className="text-sm text-muted">
            Showing {loading ? '...' : `1–${Math.min(24, meta.total)} of ${meta.total}`} Results
          </p>
          <div className="flex items-center gap-3">
            <label className="text-xs text-muted tracking-wider uppercase font-700">Sort:</label>
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1) }}
              className="text-sm border border-border px-3 py-2 bg-white focus:outline-none focus:border-primary-500"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Products */}
        <ProductGrid products={products} loading={loading} />

        {/* Pagination */}
        {meta.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            {[...Array(meta.totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 text-sm font-700 border transition-all ${
                  page === i + 1
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'border-border hover:border-primary-400 hover:text-primary-500'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const HERO_COLLECTIONS = [
  { title: 'New In', subtitle: '149 New Arrivals', href: '/collections/new-in', color: '#E8DDD0' },
  { title: "Summer Collection'25", subtitle: 'Light & Breathable', href: '/collections/summer-collection-25', color: '#D4C9B8' },
  { title: 'Bonanza Satrangi', subtitle: 'Wash & Wear', href: '/collections/bonanza-satrangi', color: '#C5B8A6' },
]

const CATEGORIES = [
  { name: 'New In', slug: 'new-in', count: 149 },
  { name: "Summer Collection '25", slug: 'summer-collection-25', count: 85 },
  { name: 'Premium Light', slug: 'premium-light', count: 42 },
  { name: 'Bonanza Satrangi', slug: 'bonanza-satrangi', count: 19 },
  { name: 'Wash & Wear', slug: 'wash-wear', count: 19 },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <div className="max-w-2xl animate-fade-in">
            <p className="text-primary-400 text-xs font-700 tracking-[0.3em] uppercase mb-4">
              New Season 2025
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight text-balance">
              Premium<br />
              <span className="text-primary-400">Unstitched</span><br />
              Fabric
            </h1>
            <p className="mt-6 text-gray-300 text-lg leading-relaxed max-w-md">
              Crafted for the modern Pakistani man. Wash & Wear, Premium Light, and exclusive collections — all at 50% off.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/collections/new-in" className="btn-primary">
                Shop New In
              </Link>
              <Link href="/collections" className="btn-outline border-white text-white hover:bg-white hover:text-dark">
                View All Collections
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative element */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:block">
          <div className="h-full bg-gradient-to-l from-primary-900/30 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-[12rem] font-bold opacity-5 text-white select-none rotate-12">م</span>
          </div>
        </div>
      </section>

      {/* Collection Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HERO_COLLECTIONS.map((col, i) => (
            <Link
              key={col.href}
              href={col.href}
              className="group relative h-64 md:h-80 overflow-hidden"
              style={{ backgroundColor: col.color }}
            >
              <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/30 transition-colors duration-300" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="font-display text-2xl font-bold text-white">{col.title}</h3>
                <p className="text-white/80 text-sm mt-1">{col.subtitle}</p>
                <span className="mt-3 text-xs text-white font-700 tracking-widest uppercase flex items-center gap-2 group-hover:gap-3 transition-all">
                  Shop Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products (Server-fetched) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs text-primary-500 font-700 tracking-[0.25em] uppercase mb-2">Handpicked</p>
            <h2 className="section-title">Featured Products</h2>
          </div>
          <Link href="/collections/new-in" className="text-sm font-700 tracking-wider text-primary-500 hover:text-primary-700 transition-colors uppercase">
            View All →
          </Link>
        </div>
        <FeaturedProductsSection />
      </section>

      {/* USP Strip */}
      <section className="bg-surface border-y border-border py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '🚚', title: 'Free Delivery', sub: 'All over Pakistan' },
              { icon: '✅', title: 'Trusted Quality', sub: 'Premium fabric guaranteed' },
              { icon: '🔄', title: 'Easy Returns', sub: '7-day return policy' },
              { icon: '🔒', title: 'Secure Payment', sub: '100% safe checkout' },
            ].map((usp) => (
              <div key={usp.title} className="flex flex-col items-center gap-2">
                <span className="text-2xl">{usp.icon}</span>
                <p className="text-sm font-700">{usp.title}</p>
                <p className="text-xs text-muted">{usp.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Browse */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-xs text-primary-500 font-700 tracking-[0.25em] uppercase mb-2">Browse</p>
          <h2 className="section-title">Shop by Collection</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="border border-border px-6 py-3 text-sm font-700 tracking-wider uppercase hover:border-primary-500 hover:text-primary-600 transition-all duration-200"
            >
              {cat.name}
              <span className="ml-2 text-xs text-muted font-400">({cat.count})</span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}

// Async server component for featured products
async function FeaturedProductsSection() {
  let products: any[] = []
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}/products/featured`,
      { next: { revalidate: 60 } }
    )
    if (res.ok) {
      products = await res.json()
    }
  } catch {
    // fallback to empty
  }

  if (!products.length) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-100 aspect-[3/4]" />
            <div className="mt-3 space-y-2">
              <div className="h-3 bg-gray-100 rounded w-1/3" />
              <div className="h-4 bg-gray-100 rounded w-3/4" />
              <div className="h-3 bg-gray-100 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  // Dynamic import to avoid SSR issues with client components
  const { ProductGrid } = await import('@/components/product/ProductGrid')
  return <ProductGrid products={products} />
}

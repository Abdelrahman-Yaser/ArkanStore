'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { productsApi, cartApi } from '@/lib/api'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { useWhatsAppStore } from '@/store/whatsappStore'

export default function ProductPage() {
  const params = useParams()
  const slug = params.slug as string
  const router = useRouter()

  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const [activeImg, setActiveImg] = useState(0)

  const { setCart, openCart } = useCartStore()
  const { addProduct, setOpen: setWaOpen } = useWhatsAppStore()
  const [waAdded, setWaAdded] = useState(false)

  function handleAddToWhatsApp() {
    if (!product) return
    addProduct({ id: product.id, name: product.name, price: product.price, color: product.color, quantity: qty })
    setWaAdded(true)
    setWaOpen(true)
    setTimeout(() => setWaAdded(false), 2000)
  }
  const { user } = useAuthStore()

  useEffect(() => {
    productsApi.getOne(slug)
      .then((res) => setProduct(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [slug])

  async function handleAddToCart() {
    if (!user) { router.push('/auth/login'); return }
    setAdding(true)
    try {
      await cartApi.add(product.id, qty)
      const cart = await cartApi.get()
      setCart(cart.data)
      setAdded(true)
      openCart()
      setTimeout(() => setAdded(false), 2500)
    } catch {}
    finally { setAdding(false) }
  }

  const discount = product?.comparePrice
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : null

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
            <div className="aspect-[3/4] bg-gray-100" />
            <div className="space-y-4">
              <div className="h-6 bg-gray-100 rounded w-1/3" />
              <div className="h-8 bg-gray-100 rounded w-3/4" />
              <div className="h-5 bg-gray-100 rounded w-1/2" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-32 text-center">
          <h1 className="font-display text-3xl mb-4">Product not found</h1>
          <Link href="/collections/new-in" className="btn-primary">Continue Shopping</Link>
        </div>
        <Footer />
      </div>
    )
  }

  const placeholderBg = ['#E8DDD0', '#D4C9B8', '#C5B8A6', '#B8A994', '#DDDAD5'][product.name.charCodeAt(0) % 5]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-primary-500">Home</Link>
          <span>›</span>
          {product.category && (
            <>
              <Link href={`/collections/${product.category.slug}`} className="hover:text-primary-500">{product.category.name}</Link>
              <span>›</span>
            </>
          )}
          <span className="text-dark">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-[3/4] bg-surface overflow-hidden">
              {discount && (
                <div className="absolute top-4 left-4 z-10 bg-primary-500 text-white text-xs font-700 px-3 py-1.5 tracking-wider">
                  {discount}% OFF
                </div>
              )}
              {product.images?.[activeImg] ? (
                <Image src={product.images[activeImg]} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: placeholderBg }}>
                  <span className="font-display text-8xl font-bold opacity-10 text-dark">{product.name[0]}</span>
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {product.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-16 h-20 flex-shrink-0 overflow-hidden border-2 transition-colors ${i === activeImg ? 'border-primary-500' : 'border-transparent hover:border-primary-300'}`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Stars */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-primary-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-xs text-muted ml-1">| Trusted Quality, Reliable Delivery</span>
            </div>

            <h1 className="font-display text-2xl md:text-3xl font-bold leading-snug">{product.name}</h1>

            {/* Price */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-2xl font-700 text-primary-600">Rs.{product.price.toLocaleString()}.00</span>
              {product.comparePrice && (
                <>
                  <span className="text-lg text-muted line-through">Rs.{product.comparePrice.toLocaleString()}.00</span>
                  <span className="badge">Sale</span>
                </>
              )}
            </div>

            {/* Color */}
            {product.color && (
              <div className="mt-5">
                <p className="text-xs font-700 tracking-wider uppercase mb-2">Color: <span className="text-muted font-400 normal-case tracking-normal">{product.color}</span></p>
                <div className="w-8 h-8 rounded-full border-2 border-primary-500 bg-gray-300" />
              </div>
            )}

            {/* Social proof */}
            <div className="mt-5 flex items-center gap-2 text-xs text-muted">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              1387+ People viewed this in the last 7 days
            </div>

            {/* Qty + Add to cart */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-11 flex items-center justify-center hover:bg-surface transition-colors text-lg">−</button>
                  <span className="w-12 text-center font-700">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-11 flex items-center justify-center hover:bg-surface transition-colors text-lg">+</button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={adding || !product.inStock}
                  className="flex-1 border border-primary-500 text-primary-600 font-700 text-sm tracking-widest uppercase py-3 hover:bg-primary-50 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {adding ? <span className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /> : added ? '✓ Added!' : 'Add To Bag'}
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={adding || !product.inStock}
                className="btn-primary w-full text-center disabled:opacity-50"
              >
                Buy It Now
              </button>
            {/* WhatsApp Order Button */}
            <button
              onClick={handleAddToWhatsApp}
              disabled={!product.inStock}
              className="w-full bg-[#25D366] text-white py-3 font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-[#20b558] transition-colors disabled:opacity-50"
            >
              {waAdded ? (
                <><span>✓ Added to WhatsApp Order!</span></>
              ) : (
                <>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Order via WhatsApp
                </>
              )}
            </button>
            </div>

            <p className="mt-4 text-xs text-muted flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              Estimated delivery: 2–4 Days from order date.
            </p>

            {/* Description */}
            {product.description && (
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-sm font-700 tracking-wider uppercase mb-3">Description</h3>
                <p className="text-sm text-muted leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Details */}
            <div className="mt-6 pt-6 border-t border-border space-y-2">
              {product.fabric && <p className="text-xs text-muted"><span className="font-700 text-dark">Fabric:</span> {product.fabric}</p>}
              {product.brand && <p className="text-xs text-muted"><span className="font-700 text-dark">Brand:</span> {product.brand}</p>}
              {product.category && <p className="text-xs text-muted"><span className="font-700 text-dark">Collection:</span> {product.category.name}</p>}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

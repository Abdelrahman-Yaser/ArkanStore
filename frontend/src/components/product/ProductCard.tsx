'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { cartApi } from '@/lib/api'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  comparePrice?: number
  images: string[]
  color?: string
  brand?: string
  inStock: boolean
}

export function ProductCard({ product }: { product: Product }) {
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const { setCart, openCart } = useCartStore()
  const { user } = useAuthStore()
  const router = useRouter()

  const discount = product.comparePrice
    ? Math.round((1 - product.price / product.comparePrice) * 100)
    : null

  const placeholderBg = ['#E8DDD0', '#D4C9B8', '#C5B8A6', '#B8A994', '#DDDAD5'][
    product.name.charCodeAt(0) % 5
  ]

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    if (!user) { router.push('/auth/login'); return }
    setAdding(true)
    try {
      await cartApi.add(product.id)
      const cart = await cartApi.get()
      setCart(cart.data)
      setAdded(true)
      openCart()
      setTimeout(() => setAdded(false), 2000)
    } catch {}
    finally { setAdding(false) }
  }

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden bg-surface aspect-[3/4]">
        {/* Discount badge */}
        {discount && (
          <div className="absolute top-3 left-3 z-10 bg-primary-500 text-white text-xs font-700 px-2 py-1 tracking-wider">
            {discount}%
          </div>
        )}

        {/* Image */}
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundColor: placeholderBg }}
          >
            <span className="font-display text-4xl font-bold opacity-20 text-dark select-none">
              {product.brand?.[0] || product.name[0]}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Add to bag button */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={adding || !product.inStock}
            className="w-full bg-primary-500 text-white text-xs font-700 tracking-widest uppercase py-3 hover:bg-primary-600 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {adding ? (
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : added ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added!
              </>
            ) : !product.inStock ? (
              'Out of Stock'
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Add To Bag
              </>
            )}
          </button>
        </div>

        {/* Wishlist button */}
        <button
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
          onClick={(e) => { e.preventDefault(); /* toggle wishlist */ }}
          aria-label="Add to wishlist"
        >
          <svg className="w-4 h-4 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="mt-3 px-0.5">
        {product.brand && (
          <p className="text-xs text-muted tracking-wider uppercase mb-0.5">{product.brand}</p>
        )}
        <h3 className="text-sm font-700 text-dark leading-snug line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="text-sm font-700 text-primary-600">Rs.{product.price.toLocaleString()}.00</span>
          {product.comparePrice && (
            <span className="text-xs text-muted line-through">Rs.{product.comparePrice.toLocaleString()}.00</span>
          )}
        </div>
      </div>
    </Link>
  )
}

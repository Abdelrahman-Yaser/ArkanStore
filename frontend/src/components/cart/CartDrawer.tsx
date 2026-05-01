'use client'
import { useCartStore } from '@/store/cartStore'
import { cartApi } from '@/lib/api'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export function CartDrawer() {
  const { items, subtotal, isOpen, closeCart, setCart } = useCartStore()
  const router = useRouter()

  async function updateQty(productId: string, quantity: number) {
    try {
      await cartApi.update(productId, quantity)
      const res = await cartApi.get()
      setCart(res.data)
    } catch {}
  }

  async function removeItem(productId: string) {
    try {
      await cartApi.remove(productId)
      const res = await cartApi.get()
      setCart(res.data)
    } catch {}
  }

  const placeholderColors = ['#E8DDD0', '#D4C9B8', '#C5B8A6', '#B8A994', '#DDDAD5']

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 transition-opacity"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-display text-xl font-bold">Shopping Bag</h2>
          <button onClick={closeCart} className="p-2 hover:text-primary-500 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Free shipping bar */}
        <div className="px-6 py-3 bg-surface border-b border-border">
          <p className="text-xs text-primary-600 font-700 tracking-wider text-center">
            ✓ You are eligible for free shipping!
          </p>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">
              <svg className="w-16 h-16 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-muted text-sm">Your bag is empty</p>
              <button onClick={closeCart} className="btn-primary text-xs">
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-6 py-4">
                  {/* Image */}
                  <div className="relative w-20 h-24 flex-shrink-0 bg-surface overflow-hidden">
                    {item.product.images?.[0] ? (
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{ backgroundColor: placeholderColors[item.product.name.charCodeAt(0) % 5] }}
                      >
                        <span className="font-display text-2xl font-bold opacity-20">{item.product.name[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-700 leading-snug line-clamp-2">{item.product.name}</h4>
                    {item.product.color && (
                      <p className="text-xs text-muted mt-0.5">Color: {item.product.color}</p>
                    )}
                    <p className="text-sm font-700 text-primary-600 mt-1">
                      Rs.{item.product.price.toLocaleString()}.00
                    </p>

                    {/* Qty controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-surface transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm font-700">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-surface transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-xs text-red-400 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted">Subtotal</span>
              <span className="font-700 text-lg">Rs.{subtotal.toLocaleString()}.00</span>
            </div>
            <p className="text-xs text-muted">Taxes and shipping calculated at checkout</p>
            <button
              onClick={() => { closeCart(); router.push('/checkout') }}
              className="btn-primary w-full text-center block"
            >
              Check Out
            </button>
            <button
              onClick={() => { closeCart(); router.push('/cart') }}
              className="w-full border border-dark text-dark text-xs font-700 tracking-widest uppercase py-3 hover:bg-surface transition-colors"
            >
              View Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}

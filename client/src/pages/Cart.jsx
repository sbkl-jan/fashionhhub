import { useState } from 'react'
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag, Loader2 } from 'lucide-react'

function Cart({ cart, loading, onUpdateQty, onRemoveItem, navigateTo }) {
  
  const subtotal = cart?.items?.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  ) || 0
  
  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08 // 8% sales tax
  const orderTotal = subtotal + shipping + tax

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Updating your shopping bag...</p>
      </div>
    )
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-5 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">Your Shopping Bag is Empty</h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
          Looks like you haven't added any fashion items to your shopping bag yet. Explore our spring-summer collection to start!
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-lg shadow-violet-500/20 w-full"
        >
          Explore Clothes Catalog
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Shopping Bag</h2>
        <p className="text-sm text-slate-500">
          You have {cart.items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ================= LEFT: CART ITEMS LIST ================= */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => {
            const prod = item.product
            if (!prod) return null
            return (
              <div
                key={item._id}
                className="flex items-center gap-4 bg-white border border-slate-100 rounded-2xl p-4 shadow-xs"
              >
                {/* Product Thumbnail */}
                <div className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-slate-50 border border-slate-100">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
                      <h4 className="text-sm font-semibold text-slate-800 truncate leading-snug">{prod.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Category: {prod.category}</p>
                    </div>
                    <span className="text-sm font-black text-slate-900">${prod.price}</span>
                  </div>

                  {/* Quantity & Delete Controls */}
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-50">
                    <div className="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">
                      <button
                        onClick={() => onUpdateQty(prod._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1 rounded-md text-slate-500 hover:bg-white disabled:opacity-40 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(prod._id, item.quantity + 1)}
                        className="p-1 rounded-md text-slate-500 hover:bg-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(prod._id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ================= RIGHT: ORDER SUMMARY ================= */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-6">
          <h3 className="text-lg font-bold text-slate-900">Order Summary</h3>

          {/* Pricing Details */}
          <div className="space-y-3.5 text-sm text-slate-500 border-b border-slate-100 pb-4">
            <div className="flex justify-between">
              <span>Bag Subtotal</span>
              <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Shipping</span>
              <span className="font-semibold text-slate-800">
                {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Sales Tax (8%)</span>
              <span className="font-semibold text-slate-800">${tax.toFixed(2)}</span>
            </div>
            {shipping > 0 && (
              <p className="text-[10px] text-violet-500 bg-violet-50 p-2 rounded-lg leading-relaxed">
                💡 Tip: Add <strong className="font-extrabold">${(100 - subtotal).toFixed(2)}</strong> more to get free shipping!
              </p>
            )}
          </div>

          {/* Total Price */}
          <div className="flex justify-between items-center text-slate-900">
            <span className="text-base font-bold">Order Total</span>
            <span className="text-xl font-black">${orderTotal.toFixed(2)}</span>
          </div>

          {/* Checkout Button */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => navigateTo('checkout')}
              className="w-full py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-500/20"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('shop')}
              className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-2xl text-xs uppercase tracking-wider cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

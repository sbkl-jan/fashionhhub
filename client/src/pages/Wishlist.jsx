import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'

function Wishlist({ user, wishlist, onToggleWishlist, onAddToCart, onMoveAllToBag, navigateTo }) {
  const items = wishlist?.products || []

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-5 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">Your Wishlist is Empty</h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
          Save your favorite fashion items here to track stock levels, price drops, and buy them anytime!
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-lg shadow-violet-500/20 w-full"
        >
          Browse Dresses Collection
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">My Saved Items</h2>
          <p className="text-sm text-slate-500">
            You have {items.length} saved fashion products in your wishlist
          </p>
        </div>
        <button
          onClick={() => onMoveAllToBag(items.map(item => item._id))}
          className="inline-flex items-center gap-2 py-3.5 px-5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer border-none shadow-xs self-start"
        >
          Move All to Bag <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Wishlist Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {items.map((prod) => (
          <div
            key={prod._id}
            className="group relative bg-white border border-slate-100 rounded-2xl p-3 shadow-xs hover:shadow-md hover:border-slate-200 transition-all flex flex-col h-full"
          >
            {/* Image */}
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-slate-50 mb-3 cursor-pointer" onClick={() => navigateTo('product-detail', prod._id)}>
              <img
                src={prod.images[0]}
                alt={prod.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              {prod.tag && (
                <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/95 text-white text-[9px] font-extrabold uppercase rounded-sm tracking-wide">
                  {prod.tag}
                </span>
              )}
            </div>

            {/* Product Details */}
            <div className="flex-grow flex flex-col justify-between space-y-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
                <h4 
                  onClick={() => navigateTo('product-detail', prod._id)}
                  className="text-slate-800 text-xs font-semibold line-clamp-2 leading-snug group-hover:text-violet-600 transition-colors cursor-pointer"
                >
                  {prod.name}
                </h4>
                <p className="text-sm font-black text-slate-950 mt-1">${prod.price}</p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-50 grid grid-cols-5 gap-2">
                <button
                  onClick={() => onAddToCart(prod._id)}
                  className="col-span-4 py-2 px-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                </button>
                <button
                  onClick={() => onToggleWishlist(prod._id)}
                  className="col-span-1 p-2 border border-slate-200 hover:border-red-200 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer transition-all"
                  title="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist

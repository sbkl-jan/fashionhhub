import { useState, useEffect } from 'react'
import { Star, ShoppingBag, Heart, Check, Plus, Minus, ArrowLeft, Loader2, MessageSquare, Send } from 'lucide-react'

function ProductDetails({ productId, user, onAddToCart, onToggleWishlist, wishlistIds = [], navigateTo }) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Interactive Product States
  const [selectedImage, setSelectedImage] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)

  // Review Form States
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false)
  const [reviewError, setReviewError] = useState('')

  const isWishlisted = product ? wishlistIds.includes(product._id || product.id) : false

  const fetchProductDetails = async () => {
    try {
      setLoading(true)
      setError('')
      const res = await fetch(`http://localhost:5000/api/products/${productId}`)
      if (!res.ok) throw new Error('Product not found')
      const data = await res.json()
      setProduct(data)
      setSelectedImage(data.images[0] || '')
      setSelectedSize(data.sizes[0] || 'M')
      setSelectedColor(data.colors[0] || 'Black')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (productId) {
      fetchProductDetails()
    }
  }, [productId])

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      navigateTo('auth')
      return
    }

    setReviewSubmitLoading(true)
    setReviewError('')

    try {
      const res = await fetch(`http://localhost:5000/api/products/${productId}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ rating, comment })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit review')
      }

      setComment('')
      setRating(5)
      // Refetch details to show the new review and updated rating
      await fetchProductDetails()
    } catch (err) {
      setReviewError(err.message)
    } finally {
      setReviewSubmitLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading fashion item details...</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto my-20 text-center space-y-5 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
        <h3 className="text-xl font-bold text-slate-800">Product Not Found</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          The requested fashion item could not be retrieved from the catalog database.
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
        >
          Return to Catalog
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Back Button */}
      <div>
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 uppercase tracking-wider cursor-pointer border-none bg-transparent"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </button>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* ================= IMAGE GALLERY VIEW ================= */}
        <div className="space-y-4">
          <div className="rounded-3xl overflow-hidden aspect-[3/4] bg-slate-50 border border-slate-100 shadow-xs relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.tag && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-slate-950 text-white text-[10px] font-black uppercase tracking-wider rounded-md">
                {product.tag}
              </span>
            )}
          </div>

          {/* Thumbnail strip (handles multiple images if present) */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 cursor-pointer transition-all flex-shrink-0 ${
                    selectedImage === img ? 'border-violet-600 scale-102 shadow-xs' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ================= INFO DETAILS PANEL ================= */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">{product.brand}</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-900 tracking-tight leading-snug">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              {/* Stars rendering */}
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-amber-400' : 'text-slate-200'}`}
                  />
                ))}
                <span className="text-xs font-extrabold text-slate-700 ml-1.5">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-slate-400">|</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {product.numReviews} Customer Reviews
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="py-4 border-t border-b border-slate-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Price</span>
              <p className="text-3xl font-black text-slate-900">${product.price.toFixed(2)}</p>
            </div>
            {/* Stock Level Badge */}
            <span className={`inline-flex px-3 py-1 text-xs font-bold uppercase rounded-full tracking-wider border ${
              product.stock === 0 
                ? 'bg-red-50 text-red-600 border-red-100' 
                : product.stock <= 5 
                  ? 'bg-amber-50 text-amber-600 border-amber-100'
                  : 'bg-emerald-50 text-emerald-600 border-emerald-100'
            }`}>
              {product.stock === 0 
                ? 'Out of Stock' 
                : product.stock <= 5 
                  ? `Only ${product.stock} items left!` 
                  : 'In Stock'
              }
            </span>
          </div>

          {/* Description */}
          {product.description && (
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Product Story</span>
              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Spec: Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Select Color: <strong className="text-slate-800 font-bold">{selectedColor}</strong></span>
              <div className="flex gap-2">
                {product.colors.map((color) => {
                  const isSelected = selectedColor === color
                  return (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-xl text-xs font-semibold uppercase transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-violet-600 bg-violet-50 text-violet-700 font-bold ring-2 ring-violet-500/20' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {color}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Spec: Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Select Size: <strong className="text-slate-800 font-bold">{selectedSize}</strong></span>
              <div className="flex gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-11 h-11 border rounded-xl flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                        isSelected 
                          ? 'border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-500/10' 
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Quantity selector and Add buttons */}
          <div className="pt-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Quantity</span>
                <div className="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-50">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={quantity <= 1 || product.stock === 0}
                    className="p-2 rounded-lg text-slate-500 hover:bg-white disabled:opacity-40 cursor-pointer bg-transparent border-none"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-bold text-slate-800 w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    disabled={quantity >= product.stock || product.stock === 0}
                    className="p-2 rounded-lg text-slate-500 hover:bg-white disabled:opacity-40 cursor-pointer bg-transparent border-none"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex-1 flex gap-3 pt-5">
                <button
                  onClick={() => onAddToCart(product._id, quantity)}
                  disabled={product.stock === 0}
                  className="flex-1 py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-400 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-violet-500/10 border-none"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                
                <button
                  onClick={() => onToggleWishlist(product._id)}
                  className={`p-3.5 border rounded-xl flex items-center justify-center hover:scale-105 active:scale-[0.95] transition-all cursor-pointer ${
                    isWishlisted 
                      ? 'border-red-100 bg-red-50 text-red-500' 
                      : 'border-slate-200 hover:border-slate-300 text-slate-400 hover:text-red-500'
                  }`}
                  aria-label="Add to Wishlist"
                >
                  <Heart className="w-5 h-5 fill-current" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= REVIEWS SECTION ================= */}
      <div className="border-t border-slate-100 pt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Side: Display Review Stats & Form */}
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg font-black text-slate-900 uppercase font-serif tracking-wide">Customer Feedback</h3>
            <p className="text-xs text-slate-500">Provide reviews and share your checkout experience with the community</p>
          </div>

          {/* Average statistics display */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex items-center gap-6">
            <div className="text-center space-y-1">
              <p className="text-4xl font-black text-slate-900">{product.rating.toFixed(1)}</p>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Out of 5 Stars</p>
            </div>
            <div className="flex-1 border-l border-slate-100 pl-6 space-y-2">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 fill-current`} />
                ))}
              </div>
              <p className="text-xs text-slate-500 font-semibold">{product.numReviews} verified buyers rating total</p>
            </div>
          </div>

          {/* Submission Form */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-violet-600" /> Write a Review
            </h4>

            {user ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                {reviewError && (
                  <div className="p-3 bg-red-50 text-red-500 border border-red-100 rounded-xl text-xs font-semibold text-center">
                    {reviewError}
                  </div>
                )}

                {/* Rating selection clicker */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Star Rating</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = star <= rating
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="hover:scale-110 active:scale-[0.9] transition-all cursor-pointer bg-transparent border-none"
                          aria-label={`Rate ${star} Stars`}
                        >
                          <Star className={`w-6 h-6 ${isFilled ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Commentary details */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Your Review</label>
                  <textarea
                    required
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us what you liked or disliked about the texture, sizing, and details..."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={reviewSubmitLoading}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border-none shadow-xs"
                >
                  {reviewSubmitLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      Submit Review <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center p-4 border border-slate-100 rounded-2xl bg-slate-50 space-y-3">
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  You must be logged in to submit a product review.
                </p>
                <button
                  onClick={() => navigateTo('auth')}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg cursor-pointer border-none shadow-xs"
                >
                  Login/Signup
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Render Reviews Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold text-slate-900">Reviews Feed ({product.reviews?.length || 0})</h4>

          {product.reviews && product.reviews.length > 0 ? (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              {product.reviews.map((rev) => (
                <div key={rev._id} className="bg-white border border-slate-100 rounded-3xl p-5 shadow-xs space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-sm font-bold text-slate-800">{rev.name}</p>
                      {/* Sub star indicators */}
                      <div className="flex items-center gap-0.5 text-amber-400 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-slate-100'}`} />
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      {new Date(rev.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium pt-1">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 border border-slate-100 rounded-3xl bg-white text-center text-slate-400 font-semibold text-xs leading-relaxed max-w-md mx-auto">
              🌸 No reviews yet for this dress. Be the first to share your thoughts!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails

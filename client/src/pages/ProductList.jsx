import { useState, useMemo, useEffect } from 'react'
import { Filter, SlidersHorizontal, Heart, ShoppingBag, Star, X, Check, Loader2 } from 'lucide-react'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const BRANDS = ['Zara', 'H&M', 'Mango', 'Adidas', 'Nike']
const COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Pink', hex: '#ec4899' },
  { name: 'Yellow', hex: '#eab308' },
  { name: 'Green', hex: '#22c55e' },
]

function ProductList({ initialCategory = '', searchQuery = '', onAddToCart, onToggleWishlist, wishlistIds = [], navigateTo }) {
  // DB loaded products state
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Filters State
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : []
  )
  const [selectedBrands, setSelectedBrands] = useState([])
  const [maxPrice, setMaxPrice] = useState(150)
  const [selectedSizes, setSelectedSizes] = useState([])
  const [selectedColors, setSelectedColors] = useState([])
  const [sortBy, setSortBy] = useState('featured')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Fetch catalog from live API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')
        let url = 'http://localhost:5000/api/products'
        if (searchQuery) {
          url += `?search=${encodeURIComponent(searchQuery)}`
        }
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error('Failed to retrieve products from database')
        }
        const data = await response.json()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [searchQuery])

  // Toggle handlers
  const handleCategoryToggle = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const handleBrandToggle = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    )
  }

  const handleSizeToggle = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    )
  }

  const handleColorToggle = (colorName) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    )
  }

  const clearAllFilters = () => {
    setSelectedCategories([])
    setSelectedBrands([])
    setMaxPrice(150)
    setSelectedSizes([])
    setSelectedColors([])
    setSortBy('featured')
  }

  // Filter and Sort Processing
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Category Filter
    if (selectedCategories.length > 0) {
      result = result.filter((prod) => selectedCategories.includes(prod.category))
    }

    // Brand Filter
    if (selectedBrands.length > 0) {
      result = result.filter((prod) => selectedBrands.includes(prod.brand))
    }

    // Price Filter
    result = result.filter((prod) => prod.price <= maxPrice)

    // Size Filter
    if (selectedSizes.length > 0) {
      result = result.filter((prod) =>
        prod.sizes.some((s) => selectedSizes.includes(s))
      )
    }

    // Color Filter
    if (selectedColors.length > 0) {
      result = result.filter((prod) =>
        prod.colors.some((c) => selectedColors.includes(c))
      )
    }

    // Sorting Logic
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [products, selectedCategories, selectedBrands, maxPrice, selectedSizes, selectedColors, sortBy])

  // Render states
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading catalog from MongoDB...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-4 p-8 bg-white border border-red-100 rounded-2xl">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto text-xl font-bold">!</div>
        <h3 className="text-lg font-bold text-slate-900">Database Connection Error</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          Could not retrieve clothing collection. Ensure your backend server is running and connected to MongoDB.
        </p>
        <p className="text-xs text-red-500 bg-red-50 py-2 px-3 rounded-lg font-mono">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
        >
          Retry Connection
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header / Breadcrumbs */}
      <div className="mb-6 space-y-1">
        <nav className="text-xs text-slate-400 font-medium">
          <a href="#home" className="hover:text-slate-600">Home</a>
          <span className="mx-2">/</span>
          <span className="text-slate-600 font-semibold">Shop Catalog</span>
        </nav>
        <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Shop Clothes</h2>
        <p className="text-sm text-slate-500">
          Showing {filteredProducts.length} of {products.length} fashion apparel items
        </p>
      </div>

      {/* Mobile sticky actions */}
      <div className="md:hidden flex gap-3 mb-6">
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-sm cursor-pointer"
        >
          <Filter className="w-4 h-4" /> Filters
        </button>
        <div className="flex-1 relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full text-center py-3 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm focus:outline-hidden focus:border-violet-500 appearance-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8 items-start">
        {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
        <aside className="hidden md:block w-64 bg-white border border-slate-100 rounded-2xl p-6 space-y-6 sticky top-24 shadow-xs">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4.5 h-4.5 text-violet-600" /> Filters
            </h3>
            <button
              onClick={clearAllFilters}
              className="text-xs font-semibold text-violet-600 hover:text-violet-500 hover:underline cursor-pointer"
            >
              Clear All
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Category</h4>
            <div className="space-y-2">
              {['Women', 'Men', 'Kids', 'Footwear', 'Bags'].map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                    className="w-4.5 h-4.5 text-violet-600 border-slate-300 rounded-sm focus:ring-violet-500 cursor-pointer"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Brand</h4>
            <div className="space-y-2">
              {BRANDS.map((brand) => (
                <label key={brand} className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandToggle(brand)}
                    className="w-4.5 h-4.5 text-violet-600 border-slate-300 rounded-sm focus:ring-violet-500 cursor-pointer"
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Max Price</h4>
              <span className="text-sm font-extrabold text-slate-900">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-violet-600"
            />
          </div>

          {/* Sizes */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Size</h4>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((size) => {
                const isSelected = selectedSizes.includes(size)
                return (
                  <button
                    key={size}
                    onClick={() => handleSizeToggle(size)}
                    className={`w-9 h-9 text-xs font-bold rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {size}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Color</h4>
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map((color) => {
                const isSelected = selectedColors.includes(color.name)
                return (
                  <button
                    key={color.name}
                    onClick={() => handleColorToggle(color.name)}
                    style={{ backgroundColor: color.hex }}
                    className={`w-6 h-6 rounded-full border border-slate-300 relative transition-transform cursor-pointer ${
                      isSelected ? 'scale-115 ring-2 ring-violet-500 ring-offset-2' : 'hover:scale-105'
                    }`}
                    title={color.name}
                  >
                    {isSelected && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Check className={`w-3.5 h-3.5 ${color.name === 'White' || color.name === 'Yellow' ? 'text-slate-950' : 'text-white'}`} />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

        </aside>

        {/* ================= MAIN CATALOG CONTENT ================= */}
        <div className="flex-1 space-y-6">
          
          {/* Top Sort Actions (Desktop) */}
          <div className="hidden md:flex justify-between items-center bg-white border border-slate-100 rounded-2xl px-6 py-4 shadow-xs">
            <span className="text-sm font-semibold text-slate-500">
              Showing {filteredProducts.length} items
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase text-slate-400 tracking-wider">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="py-1.5 px-3 border border-slate-200 text-sm font-bold text-slate-700 rounded-lg focus:outline-hidden focus:border-violet-500 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((prod) => {
                const isWishlisted = wishlistIds.includes(prod._id || prod.id)
                return (
                  <div
                    key={prod._id || prod.id}
                    className="group relative bg-white border border-slate-100 rounded-2xl p-3 shadow-xs hover:shadow-md hover:border-slate-200 transition-all flex flex-col h-full"
                  >
                    {/* Image */}
                    <div 
                      onClick={() => navigateTo('product-detail', prod._id || prod.id)}
                      className="relative rounded-xl overflow-hidden aspect-[3/4] bg-slate-50 mb-3 cursor-pointer"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      {prod.tag && (
                        <div className="absolute top-2 left-2 flex flex-col gap-1">
                          <span className="px-2 py-0.5 bg-slate-900/90 text-white text-[9px] font-extrabold uppercase rounded-sm tracking-wide">
                            {prod.tag}
                          </span>
                        </div>
                      )}
                      {/* Heart Button */}
                      <button
                        onClick={() => onToggleWishlist(prod._id || prod.id)}
                        className={`absolute top-2 right-2 p-1.5 rounded-full hover:scale-110 active:scale-[0.9] transition-all cursor-pointer shadow-sm border border-slate-100 ${
                          isWishlisted ? 'bg-red-50 text-red-500 border-red-100' : 'bg-white text-slate-400 hover:text-red-500'
                        }`}
                        aria-label="Toggle Wishlist"
                      >
                        <Heart className="w-4.5 h-4.5 fill-current" />
                      </button>
                    </div>

                    {/* Details */}
                    <div className="flex-grow flex flex-col justify-between space-y-1">
                      <div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
                          <div className="flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span>{prod.rating}</span>
                          </div>
                        </div>
                        <h4 
                          onClick={() => navigateTo('product-detail', prod._id || prod.id)}
                          className="text-slate-800 text-xs font-semibold line-clamp-2 leading-snug group-hover:text-violet-600 transition-colors cursor-pointer"
                        >
                          {prod.name}
                        </h4>
                      </div>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-sm font-black text-slate-950">${prod.price}</span>
                        <button
                          onClick={() => onAddToCart(prod._id || prod.id)}
                          className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-violet-600 hover:text-white transition-all cursor-pointer border border-slate-100 hover:border-violet-600"
                          aria-label="Add to cart"
                        >
                          <ShoppingBag className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            /* No Results Found */
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-4">
              <div className="inline-flex w-16 h-16 bg-slate-50 text-slate-400 rounded-full items-center justify-center">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No Products Found</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                We couldn't find any items matching your current filters. Try relaxing your filters or click the button below to reset.
              </p>
              <button
                onClick={clearAllFilters}
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      </div>

      {/* ================= MOBILE FILTERS DRAWER ================= */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          {/* Overlay */}
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
          ></div>
          
          {/* Drawer Panel */}
          <div className="relative w-80 max-w-full bg-white h-full flex flex-col shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-violet-600" /> Filters
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              
              {/* Reset shortcut */}
              <button
                onClick={() => {
                  clearAllFilters();
                  setMobileFilterOpen(false);
                }}
                className="w-full py-2.5 border border-dashed border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-slate-50"
              >
                Reset All Filters
              </button>

              {/* Categories */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Category</h4>
                <div className="space-y-2">
                  {['Women', 'Men', 'Kids', 'Footwear', 'Bags'].map((cat) => (
                    <label key={cat} className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryToggle(cat)}
                        className="w-4.5 h-4.5 text-violet-600 border-slate-300 rounded-sm focus:ring-violet-500 cursor-pointer"
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Brand</h4>
                <div className="space-y-2">
                  {BRANDS.map((brand) => (
                    <label key={brand} className="flex items-center gap-2.5 text-sm font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandToggle(brand)}
                        className="w-4.5 h-4.5 text-violet-600 border-slate-300 rounded-sm focus:ring-violet-500 cursor-pointer"
                      />
                      {brand}
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Max Price</h4>
                  <span className="text-sm font-extrabold text-slate-900">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((size) => {
                    const isSelected = selectedSizes.includes(size)
                    return (
                      <button
                        key={size}
                        onClick={() => handleSizeToggle(size)}
                        className={`w-9 h-9 text-xs font-bold rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                            : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider">Color</h4>
                <div className="flex flex-wrap gap-2.5">
                  {COLORS.map((color) => {
                    const isSelected = selectedColors.includes(color.name)
                    return (
                      <button
                        key={color.name}
                        onClick={() => handleColorToggle(color.name)}
                        style={{ backgroundColor: color.hex }}
                        className={`w-6 h-6 rounded-full border border-slate-300 relative transition-transform cursor-pointer ${
                          isSelected ? 'scale-115 ring-2 ring-violet-500 ring-offset-2' : 'hover:scale-105'
                        }`}
                        title={color.name}
                      >
                        {isSelected && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <Check className={`w-3.5 h-3.5 ${color.name === 'White' || color.name === 'Yellow' ? 'text-slate-950' : 'text-white'}`} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

            </div>

            {/* Footer button */}
            <div className="p-4 border-t border-slate-100">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl text-sm uppercase tracking-wider cursor-pointer"
              >
                Apply Filters ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductList

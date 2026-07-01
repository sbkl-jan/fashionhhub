import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import Auth from './pages/Auth'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import Checkout from './pages/Checkout'
import OrderHistory from './pages/OrderHistory'
import ProductDetails from './pages/ProductDetails'
import Profile from './pages/Profile'
import Wishlist from './pages/Wishlist'

function App() {
  const [currentPage, setCurrentPage] = useState('home') // 'home', 'shop', 'auth', 'cart', 'admin'
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedProductId, setSelectedProductId] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('userInfo')) || null)
  
  // Cart & Wishlist States
  const [cart, setCart] = useState(null)
  const [cartLoading, setCartLoading] = useState(false)
  const [wishlist, setWishlist] = useState(null)

  // Route wrapper function
  const navigateTo = (page, param = '') => {
    setCurrentPage(page)
    if (page === 'shop') {
      if (param.startsWith('search:')) {
        setSearchQuery(param.replace('search:', ''))
        setSelectedCategory('')
      } else {
        setSelectedCategory(param)
        setSearchQuery('')
      }
    } else if (page === 'product-detail') {
      setSelectedProductId(param)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLoginSuccess = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setCart(null)
    setWishlist(null)
    localStorage.removeItem('userInfo')
    setCurrentPage('home')
  }

  // Fetch Cart from Backend
  const fetchCart = async () => {
    if (!user) return
    try {
      setCartLoading(true)
      const res = await fetch('http://localhost:5000/api/cart', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (!res.ok) throw new Error('Failed to load cart')
      const data = await res.json()
      setCart(data)
    } catch (err) {
      console.error('Fetch cart error:', err.message)
    } finally {
      setCartLoading(false)
    }
  }

  // Fetch Wishlist from Backend
  const fetchWishlist = async () => {
    if (!user) return
    try {
      const res = await fetch('http://localhost:5000/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (res.ok) {
        const data = await res.json()
        setWishlist(data)
      }
    } catch (err) {
      console.error('Fetch wishlist error:', err.message)
    }
  }

  // Load cart and wishlist when user logs in/updates
  useEffect(() => {
    if (user) {
      fetchCart()
      fetchWishlist()
    } else {
      setCart(null)
      setWishlist(null)
    }
  }, [user])

  // ADD TO CART action helper
  const handleAddToCart = async (productId, quantity = 1) => {
    if (!user) {
      navigateTo('auth')
      return
    }
    try {
      setCartLoading(true)
      const res = await fetch('http://localhost:5000/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productId, quantity })
      })
      if (!res.ok) throw new Error('Failed to add product to cart')
      const updatedCart = await res.json()
      setCart(updatedCart)
    } catch (err) {
      alert(err.message)
    } finally {
      setCartLoading(false)
    }
  }

  // UPDATE CART ITEM QTY action helper
  const handleUpdateCartQty = async (productId, quantity) => {
    if (!user) return
    try {
      setCartLoading(true)
      const res = await fetch('http://localhost:5000/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productId, quantity })
      })
      if (!res.ok) throw new Error('Failed to update quantity')
      const updatedCart = await res.json()
      setCart(updatedCart)
    } catch (err) {
      alert(err.message)
    } finally {
      setCartLoading(false)
    }
  }

  // REMOVE CART ITEM action helper
  const handleRemoveCartItem = async (productId) => {
    if (!user) return
    try {
      setCartLoading(true)
      const res = await fetch(`http://localhost:5000/api/cart/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (!res.ok) throw new Error('Failed to remove item')
      const updatedCart = await res.json()
      setCart(updatedCart)
    } catch (err) {
      alert(err.message)
    } finally {
      setCartLoading(false)
    }
  }

  // TOGGLE WISHLIST action helper
  const handleToggleWishlist = async (productId) => {
    if (!user) {
      navigateTo('auth')
      return
    }
    try {
      const res = await fetch('http://localhost:5000/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productId })
      })
      if (!res.ok) throw new Error('Failed to toggle wishlist')
      const updatedWishlist = await res.json()
      setWishlist(updatedWishlist)
    } catch (err) {
      alert(err.message)
    }
  }

  // MOVE ALL FROM WISHLIST TO BAG action helper
  const handleMoveAllToBag = async (productIds) => {
    if (!user) {
      navigateTo('auth')
      return
    }
    try {
      setCartLoading(true)
      const cartRes = await fetch('http://localhost:5000/api/cart/bulk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ productIds })
      })
      if (!cartRes.ok) throw new Error('Failed to move items to bag')
      const updatedCart = await cartRes.json()
      setCart(updatedCart)

      const wishRes = await fetch('http://localhost:5000/api/wishlist', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (!wishRes.ok) throw new Error('Failed to clear wishlist')
      const updatedWishlist = await wishRes.json()
      setWishlist(updatedWishlist)
    } catch (err) {
      alert(err.message)
    } finally {
      setCartLoading(false)
    }
  }

  // Calculate dynamic bag totals for badge
  const cartBadgeCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
  const wishlistBadgeCount = wishlist?.products?.length || 0

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Navigation Header */}
      <Navbar 
        navigateTo={navigateTo} 
        currentPage={currentPage} 
        user={user} 
        onLogout={handleLogout}
        cartCount={cartBadgeCount}
        wishlistCount={wishlistBadgeCount}
      />

      {/* Main Layout Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <Home navigateTo={navigateTo} onAddToCart={handleAddToCart} />
        )}
        {currentPage === 'shop' && (
          <ProductList 
            initialCategory={selectedCategory} 
            searchQuery={searchQuery}
            key={`${selectedCategory}-${searchQuery}`}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist?.products?.map(p => p._id || p) || []}
            navigateTo={navigateTo}
          />
        )}
        {currentPage === 'auth' && (
          <Auth navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />
        )}
        {currentPage === 'cart' && (
          <Cart 
            cart={cart}
            loading={cartLoading}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            navigateTo={navigateTo}
          />
        )}
        {currentPage === 'admin' && (
          <AdminDashboard user={user} />
        )}
        {currentPage === 'checkout' && (
          user ? (
            <Checkout 
              user={user}
              cart={cart}
              onOrderSuccess={fetchCart}
              navigateTo={navigateTo}
            />
          ) : (
            <Auth navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />
          )
        )}
        {currentPage === 'orders' && (
          user ? (
            <OrderHistory 
              user={user}
              navigateTo={navigateTo}
            />
          ) : (
            <Auth navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />
          )
        )}
        {currentPage === 'product-detail' && (
          <ProductDetails 
            productId={selectedProductId}
            user={user}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist?.products?.map(p => p._id || p) || []}
            navigateTo={navigateTo}
          />
        )}
        {currentPage === 'profile' && (
          user ? (
            <Profile 
              user={user}
              onUpdateSuccess={handleLoginSuccess}
            />
          ) : (
            <Auth navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />
          )
        )}
        {currentPage === 'wishlist' && (
          user ? (
            <Wishlist 
              user={user}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onMoveAllToBag={handleMoveAllToBag}
              navigateTo={navigateTo}
            />
          ) : (
            <Auth navigateTo={navigateTo} onLoginSuccess={handleLoginSuccess} />
          )
        )}
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  )
}

export default App

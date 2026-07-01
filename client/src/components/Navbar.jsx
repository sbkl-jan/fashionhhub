import { useState } from 'react'
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'

function Navbar({ navigateTo, currentPage, user, onLogout, cartCount = 0, wishlistCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchVal.trim()) {
      handleLinkClick('shop', 'search:' + searchVal)
    }
  }

  // Navigation Links
  const navLinks = [
    { label: 'Women', page: 'shop', category: 'Women' },
    { label: 'Men', page: 'shop', category: 'Men' },
    { label: 'Kids', page: 'shop', category: 'Kids' },
    { label: 'All Brands', page: 'shop', category: '' },
  ]

  const handleLinkClick = (page, category = '') => {
    navigateTo(page, category)
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-xs">
      {/* Top Banner Utility Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 text-center font-medium hidden md:block">
        <span>🎉 Summer Sale: Get up to 50% off on your first order! Use code <strong className="text-white">FASHION50</strong></span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => handleLinkClick('home')}
              className="text-2xl font-black tracking-widest text-slate-950 hover:text-violet-600 transition-colors uppercase font-serif cursor-pointer"
            >
              Fashion<span className="text-violet-600">Hub</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex space-x-8">
            <button
              onClick={() => handleLinkClick('home')}
              className={`text-sm font-semibold cursor-pointer transition-all ${
                currentPage === 'home'
                  ? 'text-violet-600 underline underline-offset-8 decoration-violet-500 decoration-2'
                  : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8 decoration-violet-500 decoration-2'
              }`}
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.page, link.category)}
                className="text-sm font-semibold text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8 decoration-violet-500 decoration-2 transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                More <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                <button onClick={() => handleLinkClick('shop', 'Footwear')} className="w-full text-left block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-t-xl cursor-pointer">Footwear</button>
                <button onClick={() => handleLinkClick('shop', 'Bags')} className="w-full text-left block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-b-xl cursor-pointer">Bags</button>
              </div>
            </div>
          </nav>

          {/* Search and Utility Actions Section */}
          <div className="hidden sm:flex items-center flex-1 max-w-md justify-end gap-6 ml-auto">
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative w-full max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className={`w-4 h-4 transition-colors ${searchFocused ? 'text-violet-500' : 'text-slate-400'}`} />
              </div>
              <input
                type="text"
                placeholder="Search products, brands..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={`w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border rounded-full focus:outline-hidden focus:bg-white transition-all duration-300 ${
                  searchFocused ? 'border-violet-500 shadow-md shadow-violet-500/5 ring-1 ring-violet-500/20' : 'border-slate-200'
                }`}
              />
            </form>

            {/* Icons */}
            <div className="flex items-center gap-4 text-slate-700">
              
              {/* Account Dropdown Section */}
              {user ? (
                <div className="relative group">
                  <button className="flex flex-col items-center hover:text-violet-600 transition-colors cursor-pointer outline-hidden">
                    <img 
                      src={user.profileImage} 
                      alt={user.name} 
                      className="w-5.5 h-5.5 rounded-full object-cover border border-violet-500/30"
                    />
                    <span className="text-[10px] font-bold mt-1 text-slate-500 group-hover:text-violet-600 uppercase tracking-wider">
                      {user.name.split(' ')[0]}
                    </span>
                  </button>
                  {/* Account Actions Dropdown */}
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white border border-slate-100 rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 py-1">
                    <div className="px-4 py-2 border-b border-slate-50">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Signed In As</p>
                      <p className="text-xs font-bold text-slate-800 truncate">{user.name}</p>
                    </div>
                    {user.isAdmin && (
                      <button 
                        onClick={() => handleLinkClick('admin')} 
                        className="w-full text-left px-4 py-2 text-xs font-bold text-violet-600 hover:bg-violet-50 cursor-pointer"
                      >
                        Admin Panel
                      </button>
                    )}
                    <button 
                      onClick={() => handleLinkClick('orders')} 
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                    >
                      My Orders
                    </button>
                    <button 
                      onClick={() => handleLinkClick('profile')} 
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                    >
                      My Profile
                    </button>
                    <button 
                      onClick={onLogout} 
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-red-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => handleLinkClick('auth')}
                  className="flex flex-col items-center hover:text-violet-600 transition-colors group cursor-pointer bg-transparent border-none outline-hidden"
                >
                  <User className="w-5.5 h-5.5 stroke-[1.8]" />
                  <span className="text-[10px] font-bold mt-1 text-slate-500 group-hover:text-violet-600 transition-colors uppercase tracking-wider">Account</span>
                </button>
              )}

              <button
                onClick={() => handleLinkClick('wishlist')}
                className="flex flex-col items-center hover:text-red-500 transition-colors group relative bg-transparent border-none cursor-pointer outline-hidden"
              >
                <Heart className="w-5.5 h-5.5 stroke-[1.8]" />
                <span className="text-[10px] font-bold mt-1 text-slate-500 group-hover:text-red-500 transition-colors uppercase tracking-wider">Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                    {wishlistCount}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => handleLinkClick('cart')}
                className="flex flex-col items-center hover:text-violet-600 transition-colors group relative cursor-pointer bg-transparent border-none outline-hidden"
              >
                <ShoppingBag className="w-5.5 h-5.5 stroke-[1.8]" />
                <span className="text-[10px] font-bold mt-1 text-slate-500 group-hover:text-violet-600 transition-colors uppercase tracking-wider">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Actions (Menu & Cart) */}
          <div className="flex items-center lg:hidden gap-3 ml-auto sm:ml-0">
            <button 
              onClick={() => handleLinkClick('cart')} 
              className="relative p-2 text-slate-700 hover:text-violet-600 transition-colors cursor-pointer bg-transparent border-none"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-violet-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-hidden cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6 text-slate-800" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay / Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 bg-white border-b border-slate-200 shadow-xl transition-all duration-300 ease-in-out transform ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-4 bg-white">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-violet-500 focus:bg-white"
            />
          </form>

          {/* Links */}
          <nav className="flex flex-col gap-1">
            <button
              onClick={() => handleLinkClick('home')}
              className="w-full text-left px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-violet-600 rounded-xl transition-all cursor-pointer"
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.page, link.category)}
                className="w-full text-left px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-violet-600 rounded-xl transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Account/Wishlist Quick Options */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
            {user ? (
              <div className="flex flex-col gap-2 w-full col-span-2">
                {user.isAdmin && (
                  <button
                    onClick={() => handleLinkClick('admin')}
                    className="w-full py-2.5 bg-violet-50 border border-violet-100 rounded-xl text-sm font-bold text-violet-600 hover:bg-violet-100 transition-all cursor-pointer"
                  >
                    Admin Panel
                  </button>
                )}
                <button
                  onClick={() => {
                    onLogout()
                    setIsOpen(false)
                  }}
                  className="w-full py-2.5 bg-red-50 border border-red-100 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-100 transition-all cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleLinkClick('auth')}
                className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-violet-600 transition-all cursor-pointer"
              >
                <User className="w-4 h-4" /> Account
              </button>
            )}
            <button
              onClick={() => handleLinkClick('wishlist')}
              className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-red-500 transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4" /> Wishlist ({wishlistCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

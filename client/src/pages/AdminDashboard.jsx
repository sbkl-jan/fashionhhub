import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, SlidersHorizontal, Package, Users, ShoppingBag, DollarSign, X, Loader2 } from 'lucide-react'

function AdminDashboard({ user }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('products') // 'products', 'orders', 'users'

  // Orders Admin State
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  // Users Admin State
  const [usersList, setUsersList] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)

  // Image Upload State
  const [uploading, setUploading] = useState(false)

  // Modal control state
  const [modalOpen, setModalOpen] = useState(false)
  const [editProduct, setEditProduct] = useState(null) // null for Add, product object for Edit

  // Form Fields State
  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('Women')
  const [price, setPrice] = useState(0)
  const [stock, setStock] = useState(10)
  const [sizes, setSizes] = useState('S,M,L')
  const [colors, setColors] = useState('Black,White')
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  
  // Submit loading state
  const [submitLoading, setSubmitLoading] = useState(false)

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await fetch('http://localhost:5000/api/products')
      if (!res.ok) throw new Error('Failed to load products')
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setOrdersLoading(true)
      const res = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (!res.ok) throw new Error('Failed to load orders')
      const data = await res.json()
      setOrders(data)
    } catch (err) {
      console.error('Error fetching admin orders:', err.message)
    } finally {
      setOrdersLoading(false)
    }
  }

  // Update shipment status of an order
  const handleUpdateOrderStatus = async (orderId, shippingStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ shippingStatus })
      })
      if (!res.ok) throw new Error('Failed to update order status')
      const updatedOrder = await res.json()
      setOrders(prevOrders => prevOrders.map(o => o._id === orderId ? { ...o, shippingStatus: updatedOrder.shippingStatus } : o))
    } catch (err) {
      alert(err.message)
    }
  }

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setUsersLoading(true)
      const res = await fetch('http://localhost:5000/api/users', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      if (!res.ok) throw new Error('Failed to load users')
      const data = await res.json()
      setUsersList(data)
    } catch (err) {
      console.error('Error fetching admin users:', err.message)
    } finally {
      setUsersLoading(false)
    }
  }

  // Delete user account
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user account?')) return
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to delete user')
      fetchUsers()
    } catch (err) {
      alert(err.message)
    }
  }

  // Toggle user administrative status
  const handleToggleUserRole = async (userId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to toggle user role')
      fetchUsers()
    } catch (err) {
      alert(err.message)
    }
  }

  // Handle local image file upload to Cloudinary
  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append('image', file)
    setUploading(true)

    try {
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`
        },
        body: formData
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Image upload failed')
      setImageUrl(data.url)
    } catch (err) {
      alert(err.message)
    } finally {
      setUploading(false)
    }
  }

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchProducts()
      fetchOrders()
      fetchUsers()
    }
  }, [user])

  const openAddModal = () => {
    setEditProduct(null)
    setName('')
    setBrand('')
    setCategory('Women')
    setPrice(39.99)
    setStock(15)
    setSizes('S,M,L')
    setColors('Black,White')
    setDescription('')
    setImageUrl('https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80')
    setModalOpen(true)
  }

  const openEditModal = (prod) => {
    setEditProduct(prod)
    setName(prod.name)
    setBrand(prod.brand)
    setCategory(prod.category)
    setPrice(prod.price)
    setStock(prod.stock)
    setSizes(prod.sizes.join(','))
    setColors(prod.colors.join(','))
    setDescription(prod.description || '')
    setImageUrl(prod.images[0] || '')
    setModalOpen(true)
  }

  // Handle Create / Update Form submit
  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setSubmitLoading(true)
    
    const url = editProduct 
      ? `http://localhost:5000/api/products/${editProduct._id}`
      : 'http://localhost:5000/api/products'
      
    const method = editProduct ? 'PUT' : 'POST'

    const payload = {
      name,
      brand,
      category,
      price: Number(price),
      stock: Number(stock),
      sizes: sizes.split(',').map(s => s.trim()),
      colors: colors.split(',').map(c => c.trim()),
      description,
      images: [imageUrl]
    }

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Operation failed')
      }

      setModalOpen(false)
      fetchProducts()
    } catch (err) {
      alert(err.message)
    } finally {
      setSubmitLoading(false)
    }
  }

  // Handle Delete product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to remove this product from the store?')) return
    
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Deletion failed')
      }

      fetchProducts()
    } catch (err) {
      alert(err.message)
    }
  }

  // Access Wall Check
  if (!user || !user.isAdmin) {
    return (
      <div className="max-w-md mx-auto my-20 text-center space-y-4 p-8 bg-white border border-red-100 rounded-3xl shadow-sm">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto text-xl font-bold">!</div>
        <h3 className="text-lg font-bold text-slate-900">Access Denied</h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          You do not have administrative permissions to access the FashionHub shop manager cockpit dashboard.
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
        >
          Return Home
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Manager Cockpit</h2>
          <p className="text-sm text-slate-500">Manage products inventory, track customer checkouts, and analyze analytics</p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 py-3 px-5 bg-violet-600 hover:bg-violet-500 active:scale-[0.98] transition-all text-white font-semibold rounded-xl text-sm shadow-lg shadow-violet-500/20 cursor-pointer border-none"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Stats Counter Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Products</p>
            <p className="text-2xl font-black text-slate-900">{products.length}</p>
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Low Stock / Alert</p>
            <p className="text-2xl font-black text-slate-900">
              {products.filter(p => p.stock <= 10).length}
            </p>
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Orders Placed</p>
            <p className="text-2xl font-black text-slate-900">{orders.length}</p>
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Sales Revenue</p>
            <p className="text-2xl font-black text-slate-900">
              ${orders.reduce((sum, o) => sum + o.totalPrice, 0).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setActiveTab('products')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'products' ? 'border-violet-500 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Product Catalog ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'orders' ? 'border-violet-500 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Customer Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'users' ? 'border-violet-500 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Registered Customers ({usersList.length})
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'products' && (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
          {loading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
              <span className="text-xs font-semibold text-slate-500">Loading catalog items...</span>
            </div>
          ) : products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="px-6 py-4">Product Info</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock Levels</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {products.map((prod) => (
                    <tr key={prod._id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Product details */}
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-10 h-12 object-cover rounded-md border border-slate-100"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</p>
                          <p className="font-bold text-slate-800 truncate max-w-xs">{prod.name}</p>
                        </div>
                      </td>
                      {/* Category */}
                      <td className="px-6 py-4 font-semibold text-slate-700">{prod.category}</td>
                      {/* Price */}
                      <td className="px-6 py-4 font-black text-slate-900">${prod.price}</td>
                      {/* Stock indicator */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-sm tracking-wide ${
                          prod.stock === 0 
                            ? 'bg-red-50 text-red-500' 
                            : prod.stock <= 10 
                              ? 'bg-amber-50 text-amber-500' 
                              : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} Units`}
                        </span>
                      </td>
                      {/* CRUD options */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => openEditModal(prod)}
                            className="p-1.5 bg-slate-50 text-slate-500 hover:text-violet-600 hover:bg-violet-50 rounded-lg transition-all cursor-pointer border border-slate-200 hover:border-violet-200"
                            title="Edit details"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(prod._id)}
                            className="p-1.5 bg-slate-50 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer border border-slate-200 hover:border-red-200"
                            title="Remove product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">No products found in database.</div>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
          {ordersLoading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
              <span className="text-xs font-semibold text-slate-500">Loading orders...</span>
            </div>
          ) : orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="px-6 py-4">Order Details</th>
                    <th className="px-6 py-4">Customer Info</th>
                    <th className="px-6 py-4">Total Price</th>
                    <th className="px-6 py-4">Payment Status</th>
                    <th className="px-6 py-4">Shipping Address</th>
                    <th className="px-6 py-4">Shipment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Order items info */}
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-slate-900 font-bold uppercase tracking-wider">
                            #{order._id.substring(18)}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                          <div className="max-w-xs text-xs text-slate-500">
                            {order.items?.map((item, idx) => (
                              <div key={idx} className="truncate">
                                • {item.product?.name || 'Deleted Product'} (Qty: {item.quantity})
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                      {/* Customer info */}
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{order.user?.name || 'Unknown User'}</p>
                        <p className="text-xs text-slate-400">{order.user?.email || 'N/A'}</p>
                        <p className="text-xs text-slate-400">{order.phoneNumber}</p>
                      </td>
                      {/* Total price */}
                      <td className="px-6 py-4 font-black text-slate-900">${order.totalPrice.toFixed(2)}</td>
                      {/* Payment Status badge */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-sm tracking-wide ${
                          order.paymentStatus === 'Paid'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-amber-50 text-amber-500'
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      {/* Shipping address */}
                      <td className="px-6 py-4 max-w-xs truncate text-xs font-semibold text-slate-700" title={order.shippingAddress}>
                        {order.shippingAddress}
                      </td>
                      {/* Shipping status selector */}
                      <td className="px-6 py-4">
                        <select
                          value={order.shippingStatus}
                          onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                          className="border border-slate-200 rounded-lg px-2 py-1 text-xs font-semibold bg-slate-50 text-slate-700 focus:outline-hidden focus:border-violet-500"
                        >
                          {['Not Shipped', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">No customer orders found in database.</div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
          {usersLoading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2">
              <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
              <span className="text-xs font-semibold text-slate-500">Loading registered users...</span>
            </div>
          ) : usersList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="px-6 py-4">Customer Info</th>
                    <th className="px-6 py-4">Default Address</th>
                    <th className="px-6 py-4">Administrative Role</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {usersList.map((usr) => (
                    <tr key={usr._id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Avatar & Info */}
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={usr.profileImage}
                          alt={usr.name}
                          className="w-9 h-9 rounded-full object-cover border border-slate-100"
                        />
                        <div>
                          <p className="font-bold text-slate-800">{usr.name}</p>
                          <p className="text-xs text-slate-400 font-medium">{usr.email}</p>
                        </div>
                      </td>
                      {/* Address */}
                      <td className="px-6 py-4 text-xs font-semibold text-slate-600 max-w-xs truncate">
                        {usr.address || <span className="text-slate-300 font-normal">Not Provided</span>}
                      </td>
                      {/* Role Badge */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2.5 py-0.5 text-[9px] font-black uppercase rounded-full tracking-wider ${
                          usr.isAdmin
                            ? 'bg-violet-50 text-violet-600 border border-violet-100'
                            : 'bg-slate-50 text-slate-500 border border-slate-100'
                        }`}>
                          {usr.isAdmin ? 'Admin' : 'Shopper'}
                        </span>
                      </td>
                      {/* Role toggler and delete options */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleToggleUserRole(usr._id)}
                            disabled={usr.email === 'babajan.ibkl@gmail.com'}
                            className="px-2.5 py-1 text-[10px] font-bold text-slate-600 hover:text-violet-600 bg-slate-50 border border-slate-200 rounded-md cursor-pointer hover:bg-violet-50 disabled:opacity-40 disabled:pointer-events-none"
                            title="Toggle Admin Privilege"
                          >
                            Toggle Role
                          </button>
                          <button
                            onClick={() => handleDeleteUser(usr._id)}
                            disabled={usr.email === 'babajan.ibkl@gmail.com'}
                            className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 border border-slate-200 hover:border-red-200 rounded-md cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                            title="Remove account"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400">No users found.</div>
          )}
        </div>
      )}

      {/* ================= ADD/EDIT PRODUCT MODAL ================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"></div>
          
          {/* Modal Card */}
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-xl flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-lg">
                {editProduct ? 'Edit Product Details' : 'Add New Clothing Product'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 cursor-pointer border-none">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Product Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Structured linen blazer"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Brand</label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Zara, H&M, etc."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  >
                    {['Women', 'Men', 'Kids', 'Footwear', 'Bags', 'Accessories', 'Sportswear'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Stock Qty</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Sizes (Comma separated)</label>
                  <input
                    type="text"
                    required
                    value={sizes}
                    onChange={(e) => setSizes(e.target.value)}
                    placeholder="S,M,L,XL"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Colors (Comma separated)</label>
                  <input
                    type="text"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    placeholder="Black,White,Blue"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Product Image</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Upload Local File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 cursor-pointer"
                    />
                    {uploading && <p className="text-[10px] text-violet-600 font-bold animate-pulse mt-1">Uploading image to Cloudinary...</p>}
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Or Paste Image URL</span>
                    <input
                      type="text"
                      required
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description details..."
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:border-violet-500"
                ></textarea>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-100 flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer border-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="flex-1 py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-400 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  {submitLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default AdminDashboard

import { useState, useEffect } from 'react'
import { Calendar, ShoppingBag, Truck, DollarSign, Loader2 } from 'lucide-react'

function OrderHistory({ user, navigateTo }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return
      try {
        setLoading(true)
        setError('')
        const res = await fetch('http://localhost:5000/api/orders/myorders', {
          headers: {
            'Authorization': `Bearer ${user.token}`
          }
        })
        if (!res.ok) throw new Error('Failed to retrieve order history')
        const data = await res.json()
        setOrders(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [user])

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading purchase history...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-4 p-8 bg-white border border-red-50 rounded-2xl">
        <h3 className="text-lg font-bold text-slate-900">Error Loading Orders</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-mono text-xs">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
        >
          Retry
        </button>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-5 p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">No Orders Placed Yet</h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
          It looks like you haven't made any purchases yet. Click the link below to browse our new collection!
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-lg shadow-violet-500/20 w-full"
        >
          Shop Latest Dresses
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Order History</h2>
        <p className="text-sm text-slate-500">Track current shipping status and review invoices of past checkouts</p>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-slate-100 rounded-3xl shadow-xs overflow-hidden"
          >
            {/* Order Meta Bar */}
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex flex-wrap justify-between items-center gap-4 text-xs">
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Order Placed</p>
                  <p className="font-semibold text-slate-700 mt-0.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Total Price</p>
                  <p className="font-black text-slate-900 mt-0.5">${order.totalPrice.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Order ID</p>
                  <p className="font-mono text-slate-600 mt-0.5 uppercase tracking-wide">#{order._id.substring(18)}</p>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex gap-2">
                <span className={`inline-flex px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-full tracking-wider border ${
                  order.paymentStatus === 'Paid' 
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                    : 'bg-amber-50 text-amber-500 border-amber-100'
                }`}>
                  {order.paymentStatus}
                </span>
                <span className={`inline-flex px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-full tracking-wider border ${
                  order.shippingStatus === 'Delivered'
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                    : order.shippingStatus === 'Shipped'
                      ? 'bg-indigo-50 text-indigo-600 border-indigo-100'
                      : 'bg-amber-50 text-amber-500 border-amber-100'
                }`}>
                  {order.shippingStatus}
                </span>
              </div>
            </div>

            {/* Order Items */}
            <div className="p-6 divide-y divide-slate-100">
              {order.items?.map((item, idx) => {
                const prod = item.product
                if (!prod) return null
                return (
                  <div key={idx} className="flex gap-4 py-4 first:pt-0 last:pb-0 items-center">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-12 h-16 object-cover rounded-lg border border-slate-50 flex-shrink-0"
                    />
                    <div className="flex-grow min-w-0">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
                      <h4 className="text-sm font-semibold text-slate-800 truncate leading-snug">{prod.name}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Quantity: {item.quantity} | Size: M</p>
                    </div>
                    <span className="text-sm font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                )
              })}
            </div>
            
            {/* Delivery address footer */}
            <div className="px-6 py-3.5 bg-slate-50/50 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Truck className="w-4 h-4 text-slate-400" />
              <span>Shipped to: <strong className="text-slate-700 font-bold">{order.shippingAddress}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderHistory

import { useState } from 'react'
import { CreditCard, Truck, Phone, User, MapPin, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react'

function Checkout({ user, cart, onOrderSuccess, navigateTo }) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Form Fields State
  const [shippingName, setShippingName] = useState(user?.name || '')
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '')
  const [address, setAddress] = useState(user?.address || '')
  const [city, setCity] = useState('')
  const [zipCode, setZipCode] = useState('')
  
  // Card mock details
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242')
  const [cardExpiry, setCardExpiry] = useState('12/28')
  const [cardCvc, setCardCvc] = useState('123')

  // Coupon promo code states
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState('')
  const [couponSuccess, setCouponSuccess] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)

  // Calculate pricing
  const subtotal = cart?.items?.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  ) || 0
  
  // Calculate discount
  let discountAmount = 0
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = subtotal * (appliedCoupon.discountValue / 100)
    } else if (appliedCoupon.discountType === 'fixed') {
      discountAmount = Math.min(appliedCoupon.discountValue, subtotal)
    }
  }

  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = Math.max(0, subtotal - discountAmount) * 0.08
  const total = Math.max(0, subtotal - discountAmount + shipping + tax)

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return
    setCouponLoading(true)
    setCouponError('')
    setCouponSuccess('')
    try {
      const res = await fetch(`http://localhost:5000/api/coupons/validate/${couponCode.trim()}`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || 'Invalid coupon code')
      }
      setAppliedCoupon(data)
      setCouponSuccess(`Coupon "${data.code}" applied: ${data.discountType === 'percentage' ? `${data.discountValue}%` : `$${data.discountValue}`} off!`)
    } catch (err) {
      setCouponError(err.message)
      setAppliedCoupon(null)
    } finally {
      setCouponLoading(false)
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode('')
    setCouponSuccess('')
    setCouponError('')
  }

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const orderPayload = {
      items: cart.items.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price
      })),
      shippingAddress: `${address}, ${city}, ZIP: ${zipCode}`,
      phoneNumber,
      paymentMethod: 'Stripe',
      totalPrice: Number(total.toFixed(2)),
      couponApplied: appliedCoupon ? appliedCoupon.code : '',
      discountAmount: Number(discountAmount.toFixed(2))
    }

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(orderPayload)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Payment failed. Please verify details.')
      }

      setSuccess(true)
      onOrderSuccess() // Clears cart in App state
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-6 p-8 bg-white border border-slate-100 rounded-3xl shadow-lg">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-extrabold font-serif text-slate-950">Order Placed!</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            Your payment was successfully processed via mock Stripe gateway. A confirmation email has been dispatched.
          </p>
        </div>
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <button
            onClick={() => navigateTo('orders')}
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md"
          >
            Track My Order
          </button>
          <button
            onClick={() => navigateTo('shop')}
            className="w-full py-3 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Checkout</h2>
        <p className="text-sm text-slate-500">Provide shipping coordinates and complete your card billing details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* ================= LEFT: SHIPPING & BILLING FORM ================= */}
        <form onSubmit={handleCheckoutSubmit} className="lg:col-span-2 space-y-6">
          {error && (
            <div className="p-3.5 bg-red-50 text-red-500 border border-red-100 rounded-xl text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {/* Shipping Address Panel */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-violet-600" /> Shipping Details
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Recipient Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    placeholder="Recipient's full name"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Contact Phone</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Mobile number"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Street Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, suite, unit, street number"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Zip Code</label>
                <input
                  type="text"
                  required
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="10001"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
            </div>
          </div>

          {/* Stripe Card Panel */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-violet-600" /> Stripe Card Billing
            </h3>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Card Number</label>
              <input
                type="text"
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:border-violet-500 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Expiration Date</label>
                <input
                  type="text"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:border-violet-500 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">CVC Security Code</label>
                <input
                  type="password"
                  required
                  maxLength="4"
                  value={cardCvc}
                  onChange={(e) => setCardCvc(e.target.value)}
                  placeholder="•••"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-hidden focus:border-violet-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-400 text-white font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-500/20 border-none"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Authorizing Payment...
              </>
            ) : (
              <>
                Pay and Place Order (${total.toFixed(2)}) <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* ================= RIGHT: SUMMARY PANEL ================= */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-50">Review Order</h3>

          {/* Mini Items List */}
          <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
            {cart?.items?.map(item => (
              <div key={item._id} className="flex gap-3 items-center">
                <img
                  src={item.product?.images[0]}
                  alt={item.product?.name}
                  className="w-10 h-12 object-cover rounded-md border border-slate-50 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-semibold text-slate-800 truncate leading-snug">{item.product?.name}</h4>
                  <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
                </div>
                <span className="text-xs font-bold text-slate-950">${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {/* Coupon / Promo Code Input */}
          <div className="pt-4 border-t border-slate-50 space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Promo Code</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Enter Code (e.g. FASHION50)"
                disabled={!!appliedCoupon}
                className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs uppercase focus:outline-hidden focus:border-violet-500 disabled:bg-slate-50 disabled:text-slate-400"
              />
              {appliedCoupon ? (
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="px-3 py-2 bg-red-50 text-red-500 border border-red-100 hover:bg-red-100 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Remove
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={!couponCode.trim() || couponLoading}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  {couponLoading ? '...' : 'Apply'}
                </button>
              )}
            </div>
            {couponError && <p className="text-[10px] text-red-500 font-semibold">{couponError}</p>}
            {couponSuccess && <p className="text-[10px] text-emerald-600 font-semibold">{couponSuccess}</p>}
          </div>

          {/* Recalculated pricing */}
          <div className="space-y-3 text-xs text-slate-500 border-t border-b border-slate-50 py-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount ({appliedCoupon?.code})</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-slate-800">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span className="font-semibold text-slate-800">${tax.toFixed(2)}</span>
            </div>
          </div>

          {/* Final Total */}
          <div className="flex justify-between items-center text-slate-900">
            <span className="text-sm font-bold">Total Amount</span>
            <span className="text-lg font-black">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout

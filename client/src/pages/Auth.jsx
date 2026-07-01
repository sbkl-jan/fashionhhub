import { useState } from 'react'
import { Mail, Lock, User, MapPin, Eye, EyeOff, Loader2 } from 'lucide-react'

function Auth({ navigateTo, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Form Fields State
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [address, setAddress] = useState('')

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const url = isLogin 
      ? 'http://localhost:5000/api/users/login' 
      : 'http://localhost:5000/api/users/register'

    const payload = isLogin 
      ? { email, password } 
      : { name, email, password, address }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong. Please try again.')
      }

      // Save user session in localStorage
      localStorage.setItem('userInfo', JSON.stringify(data))

      // Trigger state updates
      onLoginSuccess(data)
      navigateTo('home')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-slate-100 rounded-3xl p-8 shadow-xl space-y-6">
        
        {/* Toggle Options */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          <button
            onClick={() => {
              setIsLogin(true)
              setError('')
            }}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all cursor-pointer ${
              isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false)
              setError('')
            }}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all cursor-pointer ${
              !isLogin ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Headers */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-extrabold font-serif text-slate-950">
            {isLogin ? 'Welcome Back' : 'Join FashionHub'}
          </h2>
          <p className="text-xs text-slate-400">
            {isLogin 
              ? 'Enter your credentials to access your shopping dashboard' 
              : 'Sign up to track orders, save wishlists, and checkout faster'}
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-3 bg-red-50 text-red-500 rounded-xl text-xs font-semibold border border-red-100 text-center animate-shake">
            {error}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          
          {/* Name Field (Register Only) */}
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[11px] font-black uppercase text-slate-400 tracking-wider">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500 focus:bg-white focus:ring-1 focus:ring-violet-500/20 transition-all font-medium text-slate-800"
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-[11px] font-black uppercase text-slate-400 tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500 focus:bg-white focus:ring-1 focus:ring-violet-500/20 transition-all font-medium text-slate-800"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-black uppercase text-slate-400 tracking-wider">Password</label>
              {isLogin && (
                <a href="#forgot" className="text-[10px] font-bold text-violet-600 hover:underline">Forgot password?</a>
              )}
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500 focus:bg-white focus:ring-1 focus:ring-violet-500/20 transition-all font-medium text-slate-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Delivery Address Field (Register Only) */}
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[11px] font-black uppercase text-slate-400 tracking-wider">Shipping Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Main St, New York, NY"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500 focus:bg-white focus:ring-1 focus:ring-violet-500/20 transition-all font-medium text-slate-800"
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-400 active:scale-[0.99] text-white font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-violet-500/20 mt-6 border-none"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Processing...
              </>
            ) : isLogin ? (
              'Sign In'
            ) : (
              'Create Account'
            )}
          </button>

        </form>

        {/* Footer Policy */}
        <div className="text-[10px] text-center text-slate-400 leading-relaxed pt-2">
          By signing {isLogin ? 'in' : 'up'}, you agree to FashionHub's <br />
          <a href="#terms" className="underline hover:text-slate-600">Terms of Service</a> and <a href="#privacy" className="underline hover:text-slate-600">Privacy Policy</a>.
        </div>

      </div>
    </div>
  )
}

export default Auth

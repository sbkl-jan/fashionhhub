import { useState } from 'react'
import { User, Mail, MapPin, Lock, Save, Loader2, CheckCircle2 } from 'lucide-react'

function Profile({ user, onUpdateSuccess }) {
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [address, setAddress] = useState(user?.address || '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [avatarUploading, setAvatarUploading] = useState(false)

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append('image', file)
    setAvatarUploading(true)
    setError('')
    setSuccess(false)

    try {
      const uploadRes = await fetch('http://localhost:5000/api/upload/avatar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${user.token}`
        },
        body: formData
      })
      const uploadData = await uploadRes.json()
      if (!uploadRes.ok) throw new Error(uploadData.message || 'Avatar upload failed')

      const saveRes = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ profileImage: uploadData.url })
      })
      const saveData = await saveRes.json()
      if (!saveRes.ok) throw new Error(saveData.message || 'Saving profile avatar failed')

      onUpdateSuccess(saveData)
      setSuccess(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setAvatarUploading(false)
    }
  }

  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (password && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      const payload = { name, email, address }
      if (password) payload.password = password

      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Profile update failed')
      }

      setSuccess(true)
      setPassword('')
      setConfirmPassword('')
      
      // Notify parent App component
      onUpdateSuccess(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">Account Settings</h2>
        <p className="text-sm text-slate-500">Update your shipping details, profile details, and security passwords</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Profile Card Summary */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs text-center space-y-4">
          <div className="relative inline-block group">
            <img
              src={user?.profileImage}
              alt={user?.name}
              className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-violet-500/20 shadow-sm transition-opacity group-hover:opacity-75"
            />
            {/* Input Overlay */}
            <label className="absolute inset-0 flex items-center justify-center bg-slate-950/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <span className="text-[9px] text-white font-extrabold uppercase tracking-wider">Change</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </label>
            {user?.isAdmin && (
              <span className="absolute bottom-0 right-0 bg-violet-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider z-10">
                Admin
              </span>
            )}
          </div>
          {avatarUploading && <p className="text-[10px] text-violet-600 font-bold animate-pulse">Uploading photo...</p>}
          <div>
            <h4 className="text-sm font-bold text-slate-900">{user?.name}</h4>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <div className="text-left border-t border-slate-50 pt-4 space-y-2">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Member Since</p>
            <p className="text-xs text-slate-600 font-semibold">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Active Member'}
            </p>
          </div>
        </div>

        {/* Update Profile Form */}
        <form onSubmit={handleProfileSubmit} className="md:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-5">
          {error && (
            <div className="p-3.5 bg-red-50 text-red-500 border border-red-100 rounded-xl text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {success && (
            <div className="p-3.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
            </div>
          )}

          {/* Recipient details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-900 border-b border-slate-50 pb-2 uppercase tracking-wide">Personal Details</h4>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Default Shipping Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                  <MapPin className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter default street address"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                />
              </div>
            </div>
          </div>

          {/* Password update (optional) */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold text-slate-900 border-b border-slate-50 pb-2 uppercase tracking-wide">Change Password (Optional)</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">New Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Confirm New Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Verify password match"
                    className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:border-violet-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-400 text-white font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-violet-500/20 border-none pt-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Saving Changes...
              </>
            ) : (
              <>
                Save Settings <Save className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Profile

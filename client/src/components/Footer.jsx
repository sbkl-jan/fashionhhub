import { Mail, ArrowRight } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm">
      {/* Upper Newsletter Section */}
      <div className="border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-lg text-center md:text-left">
            <h3 className="text-xl font-bold text-white tracking-tight">Subscribe to Our Newsletter</h3>
            <p className="text-slate-400 text-sm">
              Get updates on new collections, sales, and receive 15% off your first purchase!
            </p>
          </div>
          <form className="w-full max-w-md flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="w-4 h-4 text-slate-500" />
              </span>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full pl-9 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-hidden focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-violet-600 hover:bg-violet-500 active:scale-[0.98] transition-all text-white font-medium rounded-xl flex items-center gap-2 cursor-pointer shadow-lg shadow-violet-500/20"
            >
              Join <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <span className="text-xl font-black text-white uppercase font-serif tracking-widest">
              Fashion<span className="text-violet-500">Hub</span>
            </span>
            <p className="text-slate-400 leading-relaxed text-xs">
              FashionHub is your premium destination for trendsetting fashion, branded dresses, and premium kid's wear. We curate modern, elegant, and sustainable apparel styles to elevate your wardrobe.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a href="#facebook" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-violet-600 hover:text-white flex items-center justify-center transition-all text-slate-400" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#instagram" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-violet-600 hover:text-white flex items-center justify-center transition-all text-slate-400" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-violet-600 hover:text-white flex items-center justify-center transition-all text-slate-400" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Shop Categories */}
          <div>
            <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-4">Shop Categories</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#women" className="hover:text-violet-400 transition-colors">Women's Wear</a></li>
              <li><a href="#men" className="hover:text-violet-400 transition-colors">Men's Wear</a></li>
              <li><a href="#kids" className="hover:text-violet-400 transition-colors">Kids Wear</a></li>
              <li><a href="#brands" className="hover:text-violet-400 transition-colors">Branded Collections</a></li>
              <li><a href="#accessories" className="hover:text-violet-400 transition-colors">Accessories & Footwear</a></li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-4">Customer Support</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#track-order" className="hover:text-violet-400 transition-colors">Track Order</a></li>
              <li><a href="#shipping" className="hover:text-violet-400 transition-colors">Shipping & Delivery</a></li>
              <li><a href="#returns" className="hover:text-violet-400 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#faq" className="hover:text-violet-400 transition-colors">FAQs & Support</a></li>
              <li><a href="#contact" className="hover:text-violet-400 transition-colors">Contact Our Team</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Policies */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-wider uppercase text-xs">Headquarters</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              FashionHub Corp.<br />
              100 Fashion Boulevard, Suite 500<br />
              New York, NY 10001
            </p>
            <p className="text-xs">
              <span className="text-slate-500">Email:</span> <a href="mailto:support@fashionhub.com" className="text-violet-400 hover:underline">support@fashionhub.com</a><br />
              <span className="text-slate-500">Phone:</span> +1 (555) 123-4567
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="bg-black py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 text-center md:text-left">
            &copy; {currentYear} FashionHub. All rights reserved. Made under guidance for learning.
          </p>
          {/* Payment Badges Mock */}
          <div className="flex gap-2">
            <span className="px-2 py-1 bg-slate-900 text-slate-400 rounded-sm font-semibold tracking-wider text-[10px]">VISA</span>
            <span className="px-2 py-1 bg-slate-900 text-slate-400 rounded-sm font-semibold tracking-wider text-[10px]">MC</span>
            <span className="px-2 py-1 bg-slate-900 text-slate-400 rounded-sm font-semibold tracking-wider text-[10px]">PAYPAL</span>
            <span className="px-2 py-1 bg-slate-900 text-slate-400 rounded-sm font-semibold tracking-wider text-[10px]">STRIPE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

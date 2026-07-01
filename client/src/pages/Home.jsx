import { useState } from 'react'
import { ArrowRight, ChevronRight, ShoppingBag, Heart } from 'lucide-react'

function Home({ navigateTo }) {
  // Categories list
  const categories = [
    { name: 'Women', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&auto=format&fit=crop&q=80' },
    { name: 'Men', img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=200&auto=format&fit=crop&q=80' },
    { name: 'Kids', img: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=200&auto=format&fit=crop&q=80' },
    { name: 'Footwear', img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&auto=format&fit=crop&q=80' },
    { name: 'Bags', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&auto=format&fit=crop&q=80' },
  ]

  // Mock Products (Trending Picks)
  const products = [
    {
      id: 1,
      name: 'Structured Linen Blend Blazer',
      brand: 'Zara',
      price: 89.99,
      rating: 4.8,
      img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80',
      tag: 'Best Seller',
    },
    {
      id: 2,
      name: 'Relaxed Fit Cotton Shirt',
      brand: 'H&M',
      price: 34.99,
      rating: 4.5,
      img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop&q=80',
      tag: 'New Season',
    },
    {
      id: 3,
      name: 'Floral Print Midi Dress',
      brand: 'Mango',
      price: 69.99,
      rating: 4.7,
      img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&auto=format&fit=crop&q=80',
      tag: 'Trending',
    },
    {
      id: 4,
      name: 'Retro Platform Sneakers',
      brand: 'Adidas',
      price: 110.00,
      rating: 4.9,
      img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format&fit=crop&q=80',
      tag: 'Limited',
    },
  ]

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative h-[460px] md:h-[580px] bg-slate-900 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80"
            alt="Spring Summer Collection"
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-xl space-y-6 text-white">
            <span className="inline-block px-3 py-1 bg-violet-600/95 text-white text-xs font-extrabold uppercase tracking-widest rounded-md">
              Collection Launch
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-serif uppercase tracking-tight leading-none">
              Spring Summer <br />
              <span className="text-violet-400">2026</span>
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Your little crash course on what's moving this season. Explore curated brand collections, vibrant colors, and lightweight linen blends designed to elevate your style.
            </p>
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => navigateTo('shop')}
                className="px-6 py-3.5 bg-white text-slate-950 font-bold rounded-xl shadow-lg hover:bg-slate-100 active:scale-[0.98] transition-all text-sm uppercase tracking-wider flex items-center gap-2 cursor-pointer border-none"
              >
                Shop Collection <ArrowRight className="w-4 h-4 text-slate-900" />
              </button>
              <button
                onClick={() => navigateTo('shop')}
                className="px-6 py-3.5 bg-slate-900/80 border border-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl active:scale-[0.98] transition-all text-sm uppercase tracking-wider cursor-pointer"
              >
                View Brands
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Circular Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-slate-900 uppercase font-serif tracking-wide">
            Shop by Category
          </h3>
          <span className="text-xs font-bold text-slate-400">Select to Browse</span>
        </div>
        
        {/* Horizontal scroll strip */}
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => navigateTo('shop', cat.name)}
              className="flex-shrink-0 flex flex-col items-center gap-3 text-center group cursor-pointer snap-start bg-transparent border-none outline-hidden"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-violet-500">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs font-bold text-slate-700 group-hover:text-violet-600 transition-colors uppercase tracking-wider">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Three Column Editorial Promo Cards (Global, Hidden Gems, Luxe) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Global Store */}
          <div className="relative rounded-2xl overflow-hidden group h-[360px] md:h-[450px] shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&auto=format&fit=crop&q=80"
              alt="Global Store"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full text-white">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-1">Global Store</span>
              <h4 className="text-xl font-bold uppercase font-serif tracking-wide mb-2">Bringing the coolest global styles right to your door</h4>
              <button onClick={() => navigateTo('shop')} className="text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all mt-2 text-white bg-transparent border-none cursor-pointer self-start">
                Explore the Global Store <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Hidden Gems */}
          <div className="relative rounded-2xl overflow-hidden group h-[360px] md:h-[450px] shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop&q=80"
              alt="Hidden Gems"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full text-white">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Hidden Gems</span>
              <h4 className="text-xl font-bold uppercase font-serif tracking-wide mb-2">Niche, homegrown labels handpicked by us</h4>
              <button onClick={() => navigateTo('shop')} className="text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all mt-2 text-white bg-transparent border-none cursor-pointer self-start">
                Explore Hidden Gems <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 3: Luxe */}
          <div className="relative rounded-2xl overflow-hidden group h-[360px] md:h-[450px] shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80"
              alt="Luxe Designer Collection"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end h-full text-white">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">Luxe</span>
              <h4 className="text-xl font-bold uppercase font-serif tracking-wide mb-2">Renowned luxury labels and finest designers</h4>
              <button onClick={() => navigateTo('shop')} className="text-xs font-bold flex items-center gap-1 hover:gap-2 transition-all mt-2 text-white bg-transparent border-none cursor-pointer self-start">
                Explore Luxe <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Trending Product Grid (Product Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-slate-900 uppercase font-serif tracking-wide">
            Trending Summer Picks
          </h3>
          <button onClick={() => navigateTo('shop')} className="text-sm font-bold text-violet-600 hover:text-violet-500 flex items-center gap-1 bg-transparent border-none cursor-pointer">
            See All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {products.map((prod) => (
            <div key={prod.id} className="group relative bg-white border border-slate-100 rounded-2xl p-3 shadow-xs hover:shadow-md hover:border-slate-200 transition-all flex flex-col h-full">
              
              {/* Product Image */}
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-slate-50 mb-3">
                <img
                  src={prod.img}
                  alt={prod.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span className="px-2 py-0.5 bg-slate-900/90 text-white text-[9px] font-extrabold uppercase rounded-sm tracking-wide">
                    {prod.tag}
                  </span>
                </div>

                {/* Heart Button */}
                <button className="absolute top-2 right-2 p-1.5 bg-white rounded-full text-slate-400 hover:text-red-500 hover:scale-110 active:scale-[0.9] transition-all cursor-pointer shadow-sm border border-slate-100" aria-label="Add to Wishlist">
                  <Heart className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Product Info */}
              <div className="flex-grow flex flex-col justify-between space-y-1">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{prod.brand}</span>
                  <h4 className="text-slate-800 text-xs font-semibold line-clamp-2 leading-snug group-hover:text-violet-600 transition-colors">
                    {prod.name}
                  </h4>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-sm font-black text-slate-950">${prod.price}</span>
                  <button onClick={() => navigateTo('shop')} className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-violet-600 hover:text-white transition-all cursor-pointer border border-slate-100 hover:border-violet-600" aria-label="Add to cart">
                    <ShoppingBag className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Home

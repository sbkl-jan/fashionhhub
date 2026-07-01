const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');
const Product = require('../models/Product');

// Force DNS resolution using public DNS to resolve Atlas SRV querySrv ECONNREFUSED
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Load environment variables from server/.env relative to this file
dotenv.config({ path: path.join(__dirname, '../.env') });

const sampleProducts = [
  {
    name: 'Structured Linen Blend Blazer',
    brand: 'Zara',
    category: 'Women',
    price: 89.99,
    rating: 4.8,
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White'],
    tag: 'Best Seller',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80'],
    description: 'A structural, clean linen-blend blazer featuring notched lapels, long sleeves, front pockets, and a single-button front closure. Perfect for office and evening layering.',
  },
  {
    name: 'Relaxed Fit Cotton Shirt',
    brand: 'H&M',
    category: 'Men',
    price: 34.99,
    rating: 4.5,
    sizes: ['M', 'L', 'XL'],
    colors: ['Blue', 'White'],
    tag: 'New Season',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop&q=80'],
    description: 'Relaxed-fit shirt in an airy, woven cotton fabric. Turn-down collar, classic front button placket, open chest pocket, and single-button cuffs.',
  },
  {
    name: 'Floral Print Midi Dress',
    brand: 'Mango',
    category: 'Women',
    price: 69.99,
    rating: 4.7,
    sizes: ['XS', 'S', 'M'],
    colors: ['Red', 'Pink'],
    tag: 'Trending',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&auto=format&fit=crop&q=80'],
    description: 'Flowy, double-layered midi dress printed with delicate summer floral patterns. Features a flattering V-neck, thin adjustable shoulder straps, and a flared tier skirt.',
  },
  {
    name: 'Retro Platform Sneakers',
    brand: 'Adidas',
    category: 'Footwear',
    price: 110.00,
    rating: 4.9,
    sizes: ['S', 'M', 'L'],
    colors: ['White', 'Black'],
    tag: 'Limited',
    stock: 8,
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format&fit=crop&q=80'],
    description: 'An iconic retro design reimagined with a modern platform midsole. High-durability canvas upper, padded lining, and textured rubber sole for everyday grip.',
  },
  {
    name: 'Slim Fit Stretch Chinos',
    brand: 'H&M',
    category: 'Men',
    price: 49.99,
    rating: 4.3,
    sizes: ['M', 'L', 'XL'],
    colors: ['Khaki', 'Black'],
    tag: 'Popular',
    stock: 20,
    images: ['https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=400&auto=format&fit=crop&q=80'],
    description: 'Chino trousers in stretch cotton twill. Low-waisted with a zip fly, side slash pockets, and double welt back pockets. Tapered legs for a slim, neat outline.',
  },
  {
    name: 'Kids Hooded Windbreaker',
    brand: 'Nike',
    category: 'Kids',
    price: 45.00,
    rating: 4.6,
    sizes: ['XS', 'S'],
    colors: ['Blue', 'Yellow'],
    tag: 'New',
    stock: 10,
    images: ['https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&auto=format&fit=crop&q=80'],
    description: 'Lightweight hooded windbreaker with water-resistant ripstop shell fabric. Colorblock detailing, athletic chest logo print, zip pockets, and elastic cuffs to lock out drafts.',
  },
  {
    name: 'Denim Trucker Jacket',
    brand: 'Zara',
    category: 'Men',
    price: 79.99,
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue'],
    tag: 'Classic',
    stock: 14,
    images: ['https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=400&auto=format&fit=crop&q=80'],
    description: 'Classic denim jacket with vertical panels, long sleeves, buttoned cuffs, chest flap pockets, and side welt pockets. High-grade wash finish for a vintage feel.',
  },
  {
    name: 'Knitted Crop Cardigan',
    brand: 'Mango',
    category: 'Women',
    price: 29.99,
    rating: 4.4,
    sizes: ['S', 'M'],
    colors: ['Pink', 'White'],
    tag: 'Sale',
    stock: 18,
    images: ['https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80'],
    description: 'Chunky-knit crop cardigan styled with dropped shoulders, long balloon sleeves, and shell button fronts. Soft-touch fabric blends comfortably with any summer denim.',
  },
  {
    name: 'Classic Leather Tote Bag',
    brand: 'Zara',
    category: 'Bags',
    price: 120.00,
    rating: 4.8,
    sizes: ['M'],
    colors: ['Black', 'Brown'],
    tag: 'Luxe',
    stock: 6,
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop&q=80'],
    description: 'Minimalist rectangular handbag crafted in premium pebbled leather. Twin handles, internal zippered compartment, and top magnetic snap closure for secure packing.',
  },
  {
    name: 'Kids Organic Cotton Overalls',
    brand: 'H&M',
    category: 'Kids',
    price: 24.99,
    rating: 4.5,
    sizes: ['XS', 'S'],
    colors: ['Yellow', 'Green'],
    tag: 'Organic',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&auto=format&fit=crop&q=80'],
    description: 'Comfortable dungarees made from certified organic cotton slub weave. Features button straps, chest pocket, mock buttons at sides, and patch leg pocket slots.',
  },
];

const seedDatabase = async () => {
  try {
    console.log('🔄 Connecting to database to seed...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🔌 Connected. Purging existing products...');
    
    await Product.deleteMany();
    console.log('🧹 Purged. Inserting sample products...');
    
    await Product.insertMany(sampleProducts);
    console.log('🎉 Database seeded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();

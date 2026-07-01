const mongoose = require('mongoose');
const dns = require('dns');

// Force DNS resolution using public DNS to resolve Atlas SRV querySrv ECONNREFUSED
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI;
  const fallbackUri = process.env.LOCAL_MONGO_URI;
  let connected = false;
  // Attempt primary connection first
  if (primaryUri) {
    try {
      const conn = await mongoose.connect(primaryUri);
      console.log(`🔌 MongoDB Connected: ${conn.connection.host}`);
      connected = true;
    } catch (error) {
      console.error(`❌ Primary MongoDB Connection Error: ${error.message}`);
    }
  }
  // If primary failed, try fallback
  if (!connected && fallbackUri) {
    try {
      const conn = await mongoose.connect(fallbackUri);
      console.log(`🔌 MongoDB Connected (fallback): ${conn.connection.host}`);
      connected = true;
    } catch (fallbackError) {
      console.error(`❌ Fallback MongoDB Connection Error: ${fallbackError.message}`);
    }
  }
  // If still not connected, keep server alive but skip seeding
  if (!connected) {
    console.warn('⚠️ Unable to connect to any MongoDB instance. Continuing without DB.');
    return;
  }
  // Auto-seed default coupons if none exist
  try {
    const Coupon = require('../models/Coupon');
    const couponCount = await Coupon.countDocuments();
    if (couponCount === 0) {
      console.log('🔄 Seeding default promo coupons...');
      await Coupon.insertMany([
        { code: 'FASHION50', discountType: 'percentage', discountValue: 50, isActive: true },
        { code: 'FASHION10', discountType: 'percentage', discountValue: 10, isActive: true },
        { code: 'WELCOME15', discountType: 'fixed', discountValue: 15, isActive: true }
      ]);
      console.log('🎉 Default coupons seeded successfully!');
    }
  } catch (seedError) {
    console.error(`❌ Coupon seeding error: ${seedError.message}`);
  }
  // Auto-seed sample products if none exist
  try {
    const Product = require('../models/Product');
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('🔄 Seeding sample products...');
      await Product.insertMany([
        {
          name: 'Classic White T-Shirt',
          brand: 'FashionHub',
          category: 'Men',
          price: 19.99,
          description: '100% cotton, comfortable fit',
          sizes: ['S', 'M', 'L', 'XL'],
          colors: ['White'],
          stock: 100,
          images: ['https://via.placeholder.com/300?text=White+T-Shirt'],
          tag: 'new'
        },
        {
          name: 'Elegant Red Dress',
          brand: 'FashionHub',
          category: 'Women',
          price: 79.99,
          description: 'Flowy dress for special occasions',
          sizes: ['S', 'M', 'L'],
          colors: ['Red'],
          stock: 50,
          images: ['https://via.placeholder.com/300?text=Red+Dress'],
          tag: 'featured'
        }
      ]);
      console.log('🎉 Sample products seeded successfully!');
    }
  } catch (productSeedError) {
    console.error(`❌ Product seeding error: ${productSeedError.message}`);
  }
};

module.exports = connectDB;

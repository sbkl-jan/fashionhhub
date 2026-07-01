const Wishlist = require('../models/Wishlist');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');

    // If no wishlist exists, create an empty one
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user._id, products: [] });
    }

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching wishlist', error: error.message });
  }
};

// @desc    Toggle product in wishlist
// @route   POST /api/wishlist
// @access  Private
const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.user._id, products: [] });
    }

    const prodIndex = wishlist.products.indexOf(productId);

    if (prodIndex > -1) {
      // Product exists, remove it (toggle off)
      wishlist.products.splice(prodIndex, 1);
    } else {
      // Product doesn't exist, add it (toggle on)
      wishlist.products.push(productId);
    }

    await wishlist.save();
    
    // Return populated wishlist
    const populatedWishlist = await Wishlist.findById(wishlist._id).populate('products');
    res.status(200).json(populatedWishlist);
  } catch (error) {
    res.status(500).json({ message: 'Error updating wishlist', error: error.message });
  }
};

// @desc    Clear user wishlist
// @route   DELETE /api/wishlist
// @access  Private
const clearWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { products: [] },
      { new: true }
    ).populate('products');

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({ message: 'Error clearing wishlist', error: error.message });
  }
};

module.exports = {
  getWishlist,
  toggleWishlist,
  clearWishlist,
};

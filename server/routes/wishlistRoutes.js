const express = require('express');
const router = express.Router();
const { getWishlist, toggleWishlist, clearWishlist } = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware');

// Secure all endpoints with auth protect middleware
router.use(protect);

router.route('/')
  .get(getWishlist)
  .post(toggleWishlist)
  .delete(clearWishlist);

module.exports = router;

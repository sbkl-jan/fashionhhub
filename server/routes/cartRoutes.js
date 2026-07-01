const express = require('express');
const router = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, bulkAddToCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// Secure all endpoints with auth protect middleware
router.use(protect);

router.post('/bulk', bulkAddToCart);

router.route('/')
  .get(getCart)
  .post(addToCart)
  .put(updateCartItem);

router.route('/:productId')
  .delete(removeFromCart);

module.exports = router;

const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Secure all order routes with auth protect
router.use(protect);

router.post('/', createOrder);
router.get('/myorders', getMyOrders);

// Admin-only order routes
router.get('/', admin, getAllOrders);
router.put('/:id', admin, updateOrderStatus);

module.exports = router;

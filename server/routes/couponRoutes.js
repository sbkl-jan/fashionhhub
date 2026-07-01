const express = require('express');
const router = express.Router();
const { validateCoupon } = require('../controllers/couponController');
const { protect } = require('../middleware/authMiddleware');

// Protect all coupon validation routes
router.use(protect);

router.get('/validate/:code', validateCoupon);

module.exports = router;

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, phoneNumber, paymentMethod, totalPrice, couponApplied, discountAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items selected for purchase' });
    }

    if (!shippingAddress || !phoneNumber) {
      return res.status(400).json({ message: 'Please provide shipping details' });
    }

    // Optional: Decrement product stock levels
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock = Math.max(0, product.stock - item.quantity);
        await product.save();
      }
    }

    // Create the order document
    const order = new Order({
      user: req.user._id,
      items,
      shippingAddress,
      phoneNumber,
      paymentMethod,
      totalPrice,
      couponApplied: couponApplied || '',
      discountAmount: discountAmount || 0,
      paymentStatus: 'Paid', // Assuming successful mock Stripe payment
      shippingStatus: 'Processing',
    });

    const createdOrder = await order.save();

    // Clear user's Cart after successfully placing order
    await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: [] }
    );

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: 'Error placing order', error: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort('-createdAt');
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving your orders', error: error.message });
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .populate('items.product')
      .sort('-createdAt');
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving orders logs', error: error.message });
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { paymentStatus, shippingStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (order) {
      order.paymentStatus = paymentStatus || order.paymentStatus;
      order.shippingStatus = shippingStatus || order.shippingStatus;

      const updatedOrder = await order.save();
      res.status(200).json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating order status', error: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};

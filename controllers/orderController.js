import Order from '../models/orderModel.js';

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'id name email')
      .populate('pet', 'id name images breed')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching orders' });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('pet', 'id name images breed');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching your orders' });
  }
};

export { getOrders, getMyOrders };

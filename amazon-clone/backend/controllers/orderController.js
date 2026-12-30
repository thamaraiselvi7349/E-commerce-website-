// ==========================================
// Order Controller
// ==========================================
const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// ── @route   POST /api/orders
// ── @desc    Create a new order
// ── @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Your cart is empty' });
  }

  // Calculate prices
  const itemsPrice = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const taxPrice = itemsPrice * 0.18; // 18% GST
  const shippingPrice = itemsPrice > 500 ? 0 : 49; // Free shipping over ₹500
  const totalAmount = itemsPrice + taxPrice + shippingPrice;

  // Create the order
  const order = await Order.create({
    user: req.user._id,
    orderItems: cart.items.map((item) => ({
      product: item.product,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    })),
    shippingAddress,
    paymentMethod,
    itemsPrice: Math.round(itemsPrice * 100) / 100,
    taxPrice: Math.round(taxPrice * 100) / 100,
    shippingPrice,
    totalAmount: Math.round(totalAmount * 100) / 100,
    // Simulate payment success for non-COD methods
    isPaid: paymentMethod !== 'COD',
    paidAt: paymentMethod !== 'COD' ? new Date() : null,
    status: 'Processing',
  });

  // Update product stock
  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { countInStock: -item.quantity },
    });
  }

  // Clear the cart after placing order
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

  res.status(201).json(order);
});

// ── @route   GET /api/orders/my
// ── @desc    Get logged-in user's orders
// ── @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// ── @route   GET /api/orders/:id
// ── @desc    Get order by ID
// ── @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  // Ensure user can only access their own orders (unless admin)
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to view this order' });
  }

  res.json(order);
});

// ── @route   GET /api/orders (Admin)
// ── @desc    Get all orders
// ── @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
  res.json(orders);
});

// ── @route   PUT /api/orders/:id/status (Admin)
// ── @desc    Update order status
// ── @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  order.status = status;

  // Auto-update delivered fields
  if (status === 'Delivered') {
    order.isDelivered = true;
    order.deliveredAt = new Date();
  }

  const updatedOrder = await order.save();
  res.json(updatedOrder);
});

// ── @route   DELETE /api/orders/:id (Admin)
// ── @desc    Delete an order
// ── @access  Private/Admin
const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  await order.deleteOne();
  res.json({ message: 'Order deleted successfully' });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};

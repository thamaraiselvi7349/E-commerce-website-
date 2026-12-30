// ==========================================
// Cart Controller
// ==========================================
const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// ── @route   GET /api/cart
// ── @desc    Get user's cart
// ── @access  Private
const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name image price countInStock');

  if (cart) {
    res.json(cart);
  } else {
    // Return empty cart if none exists
    res.json({ items: [], user: req.user._id });
  }
});

// ── @route   POST /api/cart
// ── @desc    Add item to cart (or update quantity)
// ── @access  Private
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  // Validate product exists and has stock
  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  if (product.countInStock < quantity) {
    return res.status(400).json({ message: 'Insufficient stock' });
  }

  // Find or create cart for the user
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    // Create a new cart
    cart = new Cart({ user: req.user._id, items: [] });
  }

  // Check if product already in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (existingItemIndex > -1) {
    // Update quantity if item already exists
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    // Add new item to cart
    cart.items.push({
      product: productId,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
    });
  }

  await cart.save();
  res.json(cart);
});

// ── @route   PUT /api/cart/:productId
// ── @desc    Update quantity of a cart item
// ── @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;

  if (quantity < 1) {
    return res.status(400).json({ message: 'Quantity must be at least 1' });
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Item not found in cart' });
  }

  cart.items[itemIndex].quantity = quantity;
  await cart.save();
  res.json(cart);
});

// ── @route   DELETE /api/cart/:productId
// ── @desc    Remove item from cart
// ── @access  Private
const removeFromCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  // Filter out the item to remove
  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.productId
  );

  await cart.save();
  res.json(cart);
});

// ── @route   DELETE /api/cart
// ── @desc    Clear entire cart (after order placement)
// ── @access  Private
const clearCart = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.json({ message: 'Cart cleared successfully' });
});

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };

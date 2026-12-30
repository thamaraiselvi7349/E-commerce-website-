// ==========================================
// Product Controller
// ==========================================
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// ── @route   GET /api/products
// ── @desc    Get all products with search & filter
// ── @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.limit) || 12;
  const page = Number(req.query.page) || 1;

  // Build query object from request params
  const query = {};

  if (req.query.keyword) {
    query.name = { $regex: req.query.keyword, $options: 'i' }; // Case-insensitive search
  }
  if (req.query.category) {
    query.category = req.query.category;
  }
  if (req.query.minPrice || req.query.maxPrice) {
    query.price = {};
    if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
  }

  const count = await Product.countDocuments(query);
  const products = await Product.find(query)
    .limit(pageSize)
    .skip(pageSize * (page - 1))
    .sort({ createdAt: -1 });

  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    total: count,
  });
});

// ── @route   GET /api/products/featured
// ── @desc    Get featured products for homepage
// ── @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true }).limit(8);
  res.json(products);
});

// ── @route   GET /api/products/:id
// ── @desc    Get single product by ID
// ── @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// ── @route   POST /api/products
// ── @desc    Create a new product
// ── @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, originalPrice, category, image, brand, countInStock, isFeatured } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    originalPrice,
    category,
    image,
    brand,
    countInStock,
    isFeatured: isFeatured || false,
  });

  res.status(201).json(product);
});

// ── @route   PUT /api/products/:id
// ── @desc    Update a product
// ── @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    // Update only provided fields
    Object.assign(product, req.body);
    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// ── @route   DELETE /api/products/:id
// ── @desc    Delete a product
// ── @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// ── @route   POST /api/products/:id/reviews
// ── @desc    Add a product review
// ── @access  Private
const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Check if user already reviewed this product
  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    return res.status(400).json({ message: 'You have already reviewed this product' });
  }

  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);
  product.numReviews = product.reviews.length;
  // Recalculate average rating
  product.rating =
    product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

  await product.save();
  res.status(201).json({ message: 'Review added successfully' });
});

// ── @route   GET /api/products/categories
// ── @desc    Get all unique categories
// ── @access  Public
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Product.distinct('category');
  res.json(categories);
});

module.exports = {
  getProducts,
  getFeaturedProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getCategories,
};

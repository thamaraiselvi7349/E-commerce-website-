// ==========================================
// User Controller (Admin Operations)
// ==========================================
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// ── @route   GET /api/users
// ── @desc    Get all users (Admin)
// ── @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

// ── @route   GET /api/users/:id
// ── @desc    Get user by ID (Admin)
// ── @access  Private/Admin
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

// ── @route   PUT /api/users/:id
// ── @desc    Update user role (Admin)
// ── @access  Private/Admin
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;
    const updatedUser = await user.save();
    res.json({ _id: updatedUser._id, name: updatedUser.name, email: updatedUser.email, role: updatedUser.role });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

// ── @route   DELETE /api/users/:id
// ── @desc    Delete user (Admin)
// ── @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    // Prevent deleting self
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot delete your own account' });
    }
    await user.deleteOne();
    res.json({ message: 'User deleted successfully' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };

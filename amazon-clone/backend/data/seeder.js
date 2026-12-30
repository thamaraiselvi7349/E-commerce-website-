// ==========================================
// Database Seeder Script
// Run: node data/seeder.js        → seed data
// Run: node data/seeder.js -d     → destroy data
// ==========================================
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config({ path: '../.env' });

const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { sampleProducts, sampleUsers } = require('./sampleData');

connectDB();

const importData = async () => {
  try {
    // Clear existing data
    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('🗑️  Existing data cleared');

    // Hash passwords for sample users
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    // Insert users
    await User.insertMany(hashedUsers);
    console.log('👥 Users seeded');

    // Insert products
    await Product.insertMany(sampleProducts);
    console.log('📦 Products seeded');

    console.log('✅ Data imported successfully!');
    console.log('-----------------------------------');
    console.log('Admin Login:');
    console.log('  Email:    admin@amazonclone.com');
    console.log('  Password: admin123');
    console.log('-----------------------------------');
    console.log('Test User Login:');
    console.log('  Email:    john@example.com');
    console.log('  Password: password123');
    console.log('-----------------------------------');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Cart.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('🗑️  All data destroyed!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

// Check command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}

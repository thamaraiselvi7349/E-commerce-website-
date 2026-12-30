# 🛒 Amazon Clone — MERN Stack

A fully functional e-commerce web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), inspired by Amazon. This project covers all core e-commerce features including product browsing, user authentication, cart management, order processing, and a full admin panel.

---

## 📁 Project Structure

```
amazon-clone/
├── backend/                  # Node.js + Express API Server
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── userController.js
│   ├── data/
│   │   ├── sampleData.js     # 12 sample products + 3 users
│   │   └── seeder.js         # DB seeder script
│   ├── middleware/
│   │   └── authMiddleware.js # JWT protect + admin guard
│   ├── models/
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Express app entry point
│
└── frontend/                 # React.js Client
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── common/
        │   │   ├── ProductCard.js
        │   │   ├── ProtectedRoute.js
        │   │   └── StarRating.js
        │   └── layout/
        │       ├── Footer.js
        │       └── Navbar.js
        ├── context/
        │   ├── AuthContext.js  # Global user state
        │   └── CartContext.js  # Global cart state
        ├── pages/
        │   ├── admin/
        │   │   ├── AdminDashboard.js
        │   │   ├── AdminLayout.js
        │   │   ├── AdminOrders.js
        │   │   ├── AdminProducts.js
        │   │   └── AdminUsers.js
        │   ├── CartPage.js
        │   ├── CheckoutPage.js
        │   ├── HomePage.js
        │   ├── LoginPage.js
        │   ├── OrdersPage.js
        │   ├── ProductDetailPage.js
        │   ├── ProductsPage.js
        │   ├── ProfilePage.js
        │   └── RegisterPage.js
        ├── utils/
        │   └── api.js          # Axios instance with JWT interceptor
        ├── App.js              # Router config
        ├── index.css           # Global Amazon theme styles
        └── index.js            # React entry point
```

---

## ⚙️ Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) v16 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) (local) **or** a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI
- npm (comes with Node.js)

---

## 🚀 Setup & Run Instructions

### 1. Clone / Extract the project

```bash
cd amazon-clone
```

---

### 2. Setup the Backend

```bash
cd backend
npm install
```

**Configure environment variables:**

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/amazonclone
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development
```

> If using **MongoDB Atlas**, replace `MONGO_URI` with your Atlas connection string.

**Seed sample data (optional but recommended):**

```bash
npm run seed
```

This will create:
- **Admin account:** `admin@amazonclone.com` / `admin123`
- **Test user:** `john@example.com` / `password123`
- **12 sample products** across 8 categories

**Start the backend server:**

```bash
npm run dev      # Development mode (with nodemon, auto-restart)
# or
npm start        # Production mode
```

Backend will run at: `http://localhost:5000`

---

### 3. Setup the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
```

**Configure environment (optional):**

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Start the React app:**

```bash
npm start
```

Frontend will run at: `http://localhost:3000`

---

## 🔑 Demo Credentials

| Role  | Email                    | Password    |
|-------|--------------------------|-------------|
| Admin | admin@amazonclone.com    | admin123    |
| User  | john@example.com         | password123 |
| User  | jane@example.com         | password123 |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint              | Description          | Access  |
|--------|-----------------------|----------------------|---------|
| POST   | /api/auth/register    | Register new user    | Public  |
| POST   | /api/auth/login       | Login & get token    | Public  |
| GET    | /api/auth/profile     | Get own profile      | Private |
| PUT    | /api/auth/profile     | Update profile       | Private |

### Products
| Method | Endpoint                    | Description              | Access       |
|--------|-----------------------------|--------------------------|--------------|
| GET    | /api/products               | Get all products         | Public       |
| GET    | /api/products/featured      | Get featured products    | Public       |
| GET    | /api/products/:id           | Get product by ID        | Public       |
| POST   | /api/products               | Create product           | Admin        |
| PUT    | /api/products/:id           | Update product           | Admin        |
| DELETE | /api/products/:id           | Delete product           | Admin        |
| POST   | /api/products/:id/reviews   | Add review               | Private      |

### Cart
| Method | Endpoint              | Description              | Access  |
|--------|-----------------------|--------------------------|---------|
| GET    | /api/cart             | Get user cart            | Private |
| POST   | /api/cart             | Add item to cart         | Private |
| PUT    | /api/cart/:productId  | Update item quantity     | Private |
| DELETE | /api/cart/:productId  | Remove item from cart    | Private |
| DELETE | /api/cart/clear       | Clear entire cart        | Private |

### Orders
| Method | Endpoint              | Description              | Access  |
|--------|-----------------------|--------------------------|---------|
| POST   | /api/orders           | Create new order         | Private |
| GET    | /api/orders/my        | Get my orders            | Private |
| GET    | /api/orders/:id       | Get order by ID          | Private |
| GET    | /api/orders           | Get all orders           | Admin   |
| PUT    | /api/orders/:id/status | Update order status     | Admin   |
| DELETE | /api/orders/:id       | Delete order             | Admin   |

### Users (Admin)
| Method | Endpoint         | Description     | Access |
|--------|------------------|-----------------|--------|
| GET    | /api/users       | Get all users   | Admin  |
| GET    | /api/users/:id   | Get user by ID  | Admin  |
| PUT    | /api/users/:id   | Update user     | Admin  |
| DELETE | /api/users/:id   | Delete user     | Admin  |

---

## ✨ Features

### Customer Features
- 🏠 **Homepage** with featured products, categories, and promotional banners
- 🔍 **Search** products by name with real-time filtering
- 📂 **Category Filtering** — 8 product categories
- 📦 **Product Detail** page with reviews, ratings, and size selector
- 🛒 **Cart** — add, update quantity, remove items
- 💳 **Checkout** — shipping address, 4 payment methods (simulated)
- 📋 **Order History** — track order status
- 👤 **Profile** — update name, email, address, password
- ⭐ **Product Reviews** — submit and read reviews

### Admin Features
- 📊 **Dashboard** — stats (products, orders, users, revenue)
- 📦 **Product Management** — add, edit, delete products with image preview
- 🧾 **Order Management** — view details, update status, filter by status
- 👥 **User Management** — promote/demote admins, delete users

### Technical Features
- 🔐 JWT Authentication with auto-refresh on page reload
- 🔒 Bcrypt password hashing
- 🛡️ Protected routes (frontend + backend)
- 📱 Fully responsive (Bootstrap 5)
- 🎨 Amazon-themed UI with CSS variables
- ⚡ Axios interceptors for automatic token attachment
- 🌐 Context API for global state (Auth + Cart)

---

## 🗄️ Database Schema

### Users
```json
{ name, email, password (hashed), role (user|admin), address, timestamps }
```

### Products
```json
{ name, description, price, originalPrice, category, image, brand, countInStock, reviews[], rating, numReviews, isFeatured, timestamps }
```

### Cart
```json
{ user, items: [{ product, name, image, price, quantity }], timestamps }
```

### Orders
```json
{ user, orderItems[], shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalAmount, status, isPaid, isDelivered, timestamps }
```

---

## 🔧 Technologies Used

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | React.js 18, React Router v6, Axios, Bootstrap 5, React-Toastify |
| Backend    | Node.js, Express.js     |
| Database   | MongoDB, Mongoose       |
| Auth       | JWT, Bcryptjs           |
| Dev Tools  | Nodemon, VS Code        |

---

## 🚀 Future Enhancements (from Synopsis)

- [ ] Razorpay / Stripe payment gateway integration
- [ ] AI-based product recommendations
- [ ] Live chat support
- [ ] React Native mobile app
- [ ] Email notifications for orders
- [ ] Product image upload (Cloudinary)
- [ ] Wishlist feature
- [ ] Coupon / discount system

---

## 📖 License

This project is built for **educational purposes only** as part of a MERN Stack learning exercise. Not intended for commercial use.

---

**Built with ❤️ using MERN Stack**

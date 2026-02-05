# Black Pearl Liquor Mart - Backend

A Node.js/Express backend for an online alcohol store with user authentication, product management, shopping cart, and order processing.

## Features

- User Authentication (Register/Login with JWT)
- Product Management (Browse, Search, Filter by Category)
- Shopping Cart Management
- Order Processing
- Payment Integration (Simulated)
- User Profile Management
- MongoDB Database Integration

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend folder with the following:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/liquor-store
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/liquor-store
```

### 3. Seed Initial Data

```bash
node seed.js
```

This will populate the database with all products from the store.

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "1234567890"
  }
  ```

- **POST** `/api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

### Products

- **GET** `/api/products` - Get all products (supports `category` and `search` query params)
  ```
  /api/products?category=Beer
  /api/products?search=Kingfisher
  ```

- **GET** `/api/products/:id` - Get single product

- **GET** `/api/search?q=keyword` - Search products

### Cart (Requires Authentication - Add `Authorization: Bearer <token>` header)

- **GET** `/api/cart` - Get user's cart

- **POST** `/api/cart/add` - Add item to cart
  ```json
  {
    "productId": "product_id",
    "quantity": 1,
    "price": 180
  }
  ```

- **POST** `/api/cart/remove/:productId` - Remove item from cart

- **POST** `/api/cart/clear` - Clear entire cart

### Orders (Requires Authentication)

- **GET** `/api/orders` - Get all user orders

- **GET** `/api/orders/:orderId` - Get specific order

- **POST** `/api/orders` - Create new order
  ```json
  {
    "items": [
      {
        "productId": "product_id",
        "productName": "Heineken",
        "quantity": 2,
        "price": 260
      }
    ],
    "totalAmount": 520,
    "paymentMethod": "UPI",
    "deliveryAddress": "123 Main St, City"
  }
  ```

### Payment (Requires Authentication)

- **POST** `/api/payment/process` - Process payment
  ```json
  {
    "orderId": "order_id",
    "paymentMethod": "Credit Card"
  }
  ```

### User Profile (Requires Authentication)

- **GET** `/api/user/profile` - Get user profile

- **PUT** `/api/user/profile` - Update user profile
  ```json
  {
    "name": "Jane Doe",
    "phone": "9876543210",
    "address": "456 Oak Ave, City"
  }
  ```

### Health Check

- **GET** `/api/health` - Check if server is running

## Authentication

Protected endpoints require the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Database Schema

### User
- name, email, password (hashed), phone, address, createdAt

### Product
- name, category, price, image, description, inStock, createdAt

### Cart
- userId, items (productId, quantity, price), createdAt

### Order
- userId, items (productId, productName, quantity, price), totalAmount, paymentMethod, paymentStatus, orderStatus, deliveryAddress, createdAt

## Connecting to Frontend

Update your frontend JavaScript to use these API endpoints:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Register
async function register(name, email, password, phone) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone })
    });
    return response.json();
}

// Login
async function login(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    return response.json();
}

// Get products
async function getProducts(category = null) {
    let url = `${API_BASE_URL}/products`;
    if (category) url += `?category=${category}`;
    const response = await fetch(url);
    return response.json();
}

// Add to cart
async function addToCart(productId, quantity, price, token) {
    const response = await fetch(`${API_BASE_URL}/cart/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity, price })
    });
    return response.json();
}
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or MongoDB Atlas credentials are correct
- Check the connection string in `.env`

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using port 5000

### CORS Errors
- Ensure frontend is making requests to correct backend URL
- CORS is enabled for all origins (update in production)

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong random string
2. Use MongoDB Atlas instead of local MongoDB
3. Set `NODE_ENV=production`
4. Enable HTTPS
5. Restrict CORS to specific frontend URL
6. Implement proper error logging
7. Add rate limiting
8. Implement real payment gateway

## License

MIT

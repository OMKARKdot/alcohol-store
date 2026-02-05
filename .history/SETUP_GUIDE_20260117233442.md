# Black Pearl Liquor Mart - Complete Setup Guide

## Project Structure

```
alcohol store/
├── index.html                 # Main frontend file
├── script.js                  # Original frontend script
├── style.css                  # Frontend styles
├── frontend-integration.js    # Updated frontend with API integration
├── heineken.avif             # Product images
└── backend/
    ├── server.js              # Express server with all API routes
    ├── package.json           # Dependencies
    ├── .env                   # Environment variables
    ├── seed.js                # Database seeding script
    └── README.md              # Backend documentation
```

## Complete Setup Instructions

### Step 1: Install Node.js and MongoDB

1. **Download Node.js** from https://nodejs.org/ (LTS version recommended)
2. **Install MongoDB**:
   - Option A: Download from https://www.mongodb.com/try/download/community (local)
   - Option B: Use MongoDB Atlas (cloud) at https://www.mongodb.com/cloud/atlas

### Step 2: Setup Backend

1. Navigate to the backend folder:
   ```bash
   cd "d:\alcohol store\backend"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start MongoDB (if using local installation):
   ```bash
   mongod
   ```

4. Seed the database:
   ```bash
   node seed.js
   ```
   You should see: "Database seeded successfully"

5. Start the backend server:
   ```bash
   npm run dev
   ```
   You should see: "Server running on port 5000" and "Connected to MongoDB"

### Step 3: Update Frontend

Replace the content of your `script.js` file with the content from `frontend-integration.js`:

1. Open `script.js`
2. Copy all content from `frontend-integration.js` 
3. Paste it into `script.js`
4. Save the file

**OR** modify the `<script>` tag in `index.html` to point to the integration file:
```html
<script src="frontend-integration.js"></script>
```

### Step 4: Run the Frontend

1. Open `index.html` in your browser (right-click → Open with browser)
   - Or use Live Server extension in VS Code

### Step 5: Test the Application

1. **Register**: Click on products to see if you're prompted to register
2. **Add Products**: After login, add products to cart
3. **Checkout**: Click "Proceed to Pay" to test the order flow
4. **View Orders**: Check your order history

## API Testing with Postman

You can test the API endpoints using Postman:

1. Download Postman from https://www.postman.com/downloads/
2. Import the API requests or create them manually

### Example Requests:

**Register User:**
```
POST http://localhost:5000/api/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

**Get Products:**
```
GET http://localhost:5000/api/products?category=Beer
```

**Add to Cart (requires token):**
```
POST http://localhost:5000/api/cart/add
Headers: Authorization: Bearer <token_from_login>
Body: {
  "productId": "product_id",
  "quantity": 1,
  "price": 180
}
```

## Environment Configuration

The `.env` file in the backend folder controls:

```env
PORT=5000                    # Server port
MONGODB_URI=...              # Database connection
JWT_SECRET=...               # Token secret key
NODE_ENV=development         # Environment mode
```

### Using MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/liquor-store
```

## Common Issues & Solutions

### Issue: MongoDB connection refused
**Solution**: 
- Ensure MongoDB is running (`mongod` in terminal)
- Check connection string in `.env`
- Use MongoDB Atlas if local installation is problematic

### Issue: Port 5000 already in use
**Solution**:
- Change PORT in `.env` to 5001 or another free port
- Update API_BASE_URL in `frontend-integration.js`

### Issue: CORS errors
**Solution**: The backend has CORS enabled for all origins in development. In production, restrict it to your frontend URL.

### Issue: Product images not showing
**Solution**: Ensure all product image files (.jpg, .jpeg, .avif) are in the same folder as `index.html`

### Issue: Can't add to cart without login
**This is by design** - Users must register/login to use cart features. This is handled by the API.

## Features Overview

### User Features
- ✅ User Registration & Login
- ✅ Profile Management
- ✅ Shopping Cart
- ✅ Product Search & Filtering
- ✅ Order History
- ✅ Payment Processing

### Admin Features (Future)
- Product Management (CRUD)
- Order Management
- User Management
- Inventory Tracking

## Security Considerations

For production deployment:

1. **Change JWT_SECRET** to a strong random string
2. **Use HTTPS** instead of HTTP
3. **Enable Rate Limiting** to prevent abuse
4. **Validate User Input** on backend
5. **Use Real Payment Gateway** (Stripe, Razorpay, etc.)
6. **Restrict CORS** to specific frontend URL
7. **Enable Database Authentication**
8. **Use Environment-specific configs**

## Database Management

### View/Manage Data

Using MongoDB Compass (GUI):
1. Download from https://www.mongodb.com/products/compass
2. Connect to `mongodb://localhost:27017`
3. Browse collections and edit data

Using MongoDB Shell:
```bash
mongosh
use liquor-store
db.products.find()
db.users.find()
db.orders.find()
```

### Reset Database

```bash
node seed.js  # Re-seed all products
```

## Next Steps

1. **Add More Features**:
   - Wishlist functionality
   - Product reviews/ratings
   - Email notifications
   - SMS alerts

2. **Integration with Real Payment Gateway**:
   - Razorpay (India)
   - Stripe (International)
   - PayPal

3. **Admin Dashboard**:
   - Manage products
   - Manage orders
   - View analytics

4. **Mobile App**:
   - React Native or Flutter app
   - Same backend API

## Support & Documentation

- Express.js: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- JWT: https://jwt.io/
- Mongoose: https://mongoosejs.com/

## Questions?

Refer to:
- Backend README: `/backend/README.md`
- API Documentation: `/backend/README.md` (API Endpoints section)
- Frontend Integration: `frontend-integration.js` (code comments)

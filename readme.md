# E-commerce Backend API

A complete e-commerce backend built with Node.js, Express, MySQL, and Sequelize ORM.

## Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control (Admin/Customer)
- Password change functionality

### User Management
- User profile management
- Address management with default address support
- View all users (Admin only)

### Product Management
- CRUD operations for products
- Product search and filtering
- Price range filtering
- Sorting options (price, name, date)
- Category-based filtering
- Featured products
- Product images and variants support
- Stock management

### Category Management
- CRUD operations for categories
- Category-product relationships

### Shopping Cart
- Add items to cart
- Update item quantities
- Remove items from cart
- Clear cart
- Real-time price calculation

### Order Management
- Create orders from cart
- Order history
- Order tracking
- Order status updates (pending, processing, shipped, delivered, cancelled)
- Order cancellation with stock restoration
- Admin order management

### Coupon System
- Create and manage discount coupons
- Percentage and fixed amount discounts
- Coupon validation with:
  - Date range validation
  - Minimum purchase requirements
  - Usage limits
  - Maximum discount caps

### Review System
- Product reviews and ratings
- Star ratings (1-5)
- Review management (create, update, delete)
- One review per user per product

### Wishlist
- Add/remove products from wishlist
- View wishlist items

## Project Structure

```
ecommerce-backend/
├── config/
│   ├── database.config.js
│   └── auth.config.js
├── models/
│   ├── index.js
│   ├── user.model.js
│   ├── category.model.js
│   ├── product.model.js
│   ├── cart.model.js
│   ├── cartItem.model.js
│   ├── order.model.js
│   ├── orderItem.model.js
│   ├── review.model.js
│   ├── wishlist.model.js
│   ├── address.model.js
│   └── coupon.model.js
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── category.controller.js
│   ├── product.controller.js
│   ├── cart.controller.js
│   ├── order.controller.js
│   ├── review.controller.js
│   ├── wishlist.controller.js
│   ├── address.controller.js
│   └── coupon.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── category.routes.js
│   ├── product.routes.js
│   ├── cart.routes.js
│   ├── order.routes.js
│   ├── review.routes.js
│   ├── wishlist.routes.js
│   ├── address.routes.js
│   └── coupon.routes.js
├── middleware/
│   └── auth.middleware.js
├── .env
├── .env.example
├── package.json
├── server.js
└── README.md
```

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup MySQL Database**
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE ecommerce_db;
```

4. **Configure environment variables**
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env and update with your credentials
```

5. **Start the server**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - Login user
```

### Users
```
GET    /api/users/profile       - Get user profile (Auth)
PUT    /api/users/profile       - Update user profile (Auth)
PUT    /api/users/change-password - Change password (Auth)
GET    /api/users/all           - Get all users (Admin)
```

### Categories
```
POST   /api/categories          - Create category (Admin)
GET    /api/categories          - Get all categories
GET    /api/categories/:id      - Get category by ID
PUT    /api/categories/:id      - Update category (Admin)
DELETE /api/categories/:id      - Delete category (Admin)
```

### Products
```
POST   /api/products            - Create product (Admin)
GET    /api/products            - Get all products (with filters)
GET    /api/products/featured   - Get featured products
GET    /api/products/:id        - Get product by ID
PUT    /api/products/:id        - Update product (Admin)
DELETE /api/products/:id        - Delete product (Admin)
```

**Product Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `categoryId` - Filter by category
- `search` - Search in name and description
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sort` - Sort by (price_asc, price_desc, name)

### Cart
```
GET    /api/cart                - Get user cart (Auth)
POST   /api/cart/add            - Add item to cart (Auth)
PUT    /api/cart/item/:itemId   - Update cart item (Auth)
DELETE /api/cart/item/:itemId   - Remove item from cart (Auth)
DELETE /api/cart/clear          - Clear cart (Auth)
```

### Orders
```
POST   /api/orders              - Create order (Auth)
GET    /api/orders/my-orders    - Get user orders (Auth)
GET    /api/orders/all          - Get all orders (Admin)
GET    /api/orders/:id          - Get order by ID (Auth)
PUT    /api/orders/:id/status   - Update order status (Admin)
PUT    /api/orders/:id/cancel   - Cancel order (Auth)
```

### Reviews
```
POST   /api/reviews             - Create review (Auth)
GET    /api/reviews/product/:productId - Get product reviews
PUT    /api/reviews/:id         - Update review (Auth)
DELETE /api/reviews/:id         - Delete review (Auth)
```

### Wishlist
```
GET    /api/wishlist            - Get wishlist (Auth)
POST   /api/wishlist/add        - Add to wishlist (Auth)
DELETE /api/wishlist/:id        - Remove from wishlist (Auth)
```

### Addresses
```
POST   /api/addresses           - Create address (Auth)
GET    /api/addresses           - Get user addresses (Auth)
PUT    /api/addresses/:id       - Update address (Auth)
DELETE /api/addresses/:id       - Delete address (Auth)
PUT    /api/addresses/:id/set-default - Set default address (Auth)
```

### Coupons
```
POST   /api/coupons             - Create coupon (Admin)
GET    /api/coupons             - Get all coupons (Admin)
POST   /api/coupons/validate    - Validate coupon (Auth)
PUT    /api/coupons/:id         - Update coupon (Admin)
DELETE /api/coupons/:id         - Delete coupon (Admin)
```

## Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "customer",
  "accessToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Create Product (Admin)
```bash
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "iPhone 15 Pro",
  "description": "Latest iPhone with A17 Pro chip",
  "price": 999.99,
  "comparePrice": 1099.99,
  "sku": "IPH15PRO128",
  "stock": 50,
  "categoryId": 1,
  "brand": "Apple",
  "images": ["image1.jpg", "image2.jpg"],
  "isFeatured": true,
  "weight": 0.187,
  "dimensions": {
    "length": 15.0,
    "width": 7.1,
    "height": 0.8
  }
}
```

### Get Products with Filters
```bash
GET /api/products?page=1&limit=10&categoryId=1&minPrice=100&maxPrice=1000&sort=price_asc&search=phone
```

### Add to Cart
```bash
POST /api/cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

### Create Order
```bash
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddressId": 1,
  "paymentMethod": "credit_card",
  "couponCode": "SAVE20"
}
```

### Create Review
```bash
POST /api/reviews
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "rating": 5,
  "title": "Excellent product!",
  "comment": "Really satisfied with the quality and delivery."
}
```

### Create Coupon (Admin)
```bash
POST /api/coupons
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "code": "SUMMER2024",
  "description": "Summer sale 20% off",
  "discountType": "percentage",
  "discountValue": 20,
  "minPurchase": 100,
  "maxDiscount": 50,
  "usageLimit": 100,
  "startDate": "2024-06-01",
  "endDate": "2024-08-31",
  "isActive": true
}
```

### Validate Coupon
```bash
POST /api/coupons/validate
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "SUMMER2024",
  "subtotal": 150
}

Response:
{
  "valid": true,
  "discount": 30,
  "coupon": {
    "id": 1,
    "code": "SUMMER2024",
    "discountType": "percentage",
    "discountValue": 20
  }
}
```

## Authentication

Most endpoints require authentication. Include the JWT token in the request header:

```
Authorization: Bearer <your_jwt_token>
```

or

```
x-access-token: <your_jwt_token>
```

## Database Schema

### Users Table
- id, username, email, password, firstName, lastName, phone, role, isActive

### Categories Table
- id, name, description, slug, image, isActive

### Products Table
- id, name, description, price, comparePrice, sku, stock, images, slug, brand, weight, dimensions, isActive, isFeatured, categoryId

### Carts Table
- id, userId

### Cart Items Table
- id, cartId, productId, quantity, price

### Orders Table
- id, userId, orderNumber, status, subtotal, tax, shippingCost, discount, total, paymentMethod, paymentStatus, shippingAddressId, couponId, notes

### Order Items Table
- id, orderId, productId, quantity, price, subtotal

### Reviews Table
- id, userId, productId, rating, title, comment, isVerified

### Wishlists Table
- id, userId, productId

### Addresses Table
- id, userId, fullName, phone, addressLine1, addressLine2, city, state, postalCode, country, isDefault

### Coupons Table
- id, code, description, discountType, discountValue, minPurchase, maxDiscount, usageLimit, usageCount, startDate, endDate, isActive

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control
- Input validation
- SQL injection prevention (via Sequelize)
- CORS enabled

## Best Practices Implemented

- MVC architecture pattern
- RESTful API design
- Error handling middleware
- Environment configuration
- Database relationships with Sequelize
- Pagination for large datasets
- Query parameter filtering
- Stock management
- Order tracking system
- Coupon validation logic

## Future Enhancements

- File upload for product images
- Email notifications
- Payment gateway integration
- Real-time order tracking
- Analytics and reporting
- Multiple payment methods
- Inventory alerts
- Product variants (size, color)
- Advanced search with Elasticsearch
- Rate limiting
- API documentation with Swagger
- Unit and integration tests

## License

ISC

## Support

For issues and questions, please open an issue in the repository.
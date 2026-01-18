# 🎟️ Ticket Booking Application

A production-ready ticket booking application built with React, Node.js, and MongoDB. Features separate admin and user panels, JWT authentication, Razorpay payment integration, and comprehensive booking management.

## Features

### User Features
- User registration and login with JWT authentication
- Browse attractions and events
- View detailed attraction information
- Book tickets with date and quantity selection
- Online payment via Razorpay
- Cash payment option (pay at counter)
- View booking history
- Download/view e-tickets
- Profile management

### Admin Features
- Admin dashboard with analytics
- Manage attractions/events
- Manage ticket pricing and availability
- Manage bookings and confirm cash payments
- User management
- Payment and transaction monitoring
- Reports and analytics

### Legal Pages
- About Us
- Privacy Policy
- Terms & Conditions
- Refund & Cancellation Policy
- Contact Us

## Tech Stack

### Frontend
- React.js
- React Router
- Axios
- React Hook Form
- Recharts (for analytics)
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Razorpay SDK
- bcryptjs

## Project Structure

```
booking-application/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Attraction.js
│   │   ├── Booking.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── attractions.js
│   │   ├── bookings.js
│   │   ├── payments.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── ...
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Razorpay account (for payment integration)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/booking-app
JWT_SECRET=your-super-secret-jwt-key-change-in-production
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=your-razorpay-key-id
```

4. Start the development server:
```bash
npm start
```

## Database Schemas

### User Schema
- name, email, password, phone
- role (USER/ADMIN)
- isActive status
- timestamps

### Attraction Schema
- title, description, location, category
- images array
- ticketTypes array (name, price, availableQuantity)
- isActive status
- timestamps

### Booking Schema
- userId, attractionId
- bookingDate
- tickets array
- totalAmount
- paymentMethod (RAZORPAY/CASH)
- paymentStatus (PENDING/PAID/FAILED)
- bookingStatus (CONFIRMED/CANCELLED)
- transactionId
- timestamps

### Payment Schema
- bookingId
- razorpayOrderId, razorpayPaymentId, razorpaySignature
- amount, currency
- status (PENDING/SUCCESS/FAILED)
- timestamps

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Attractions
- `GET /api/attractions` - Get all attractions
- `GET /api/attractions/:id` - Get single attraction
- `POST /api/attractions` - Create attraction (Admin)
- `PUT /api/attractions/:id` - Update attraction (Admin)
- `DELETE /api/attractions/:id` - Delete attraction (Admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get single booking
- `GET /api/bookings/admin/all` - Get all bookings (Admin)
- `PUT /api/bookings/:id/status` - Update booking status (Admin)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify Razorpay payment
- `POST /api/payments/cash-confirm` - Confirm cash payment (Admin)

### Admin
- `GET /api/admin/dashboard` - Get dashboard analytics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/status` - Update user status
- `GET /api/admin/payments` - Get all payments

## Creating Admin User

To create an admin user, you can use MongoDB directly or create a script:

```javascript
// In MongoDB shell or Node.js script
const User = require('./models/User');
const user = new User({
  name: 'Admin',
  email: 'admin@example.com',
  password: 'admin123',
  role: 'ADMIN'
});
user.save();
```

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation
- Secure Razorpay payment verification
- CORS configuration

## Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB connection string is correct
3. Deploy to platforms like Heroku, Railway, or AWS

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy the `build` folder to platforms like Netlify, Vercel, or AWS S3

## Environment Variables

### Backend
- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `RAZORPAY_KEY_ID` - Razorpay key ID
- `RAZORPAY_KEY_SECRET` - Razorpay key secret

### Frontend
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_RAZORPAY_KEY_ID` - Razorpay key ID (for frontend)

## License

© 2026 Ticket Booking Platform. All rights reserved.

## Support

For support, please contact us through the Contact Us page in the application.


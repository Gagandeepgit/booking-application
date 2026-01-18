# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Razorpay account (for payment integration)

## Step-by-Step Setup

### 1. Clone/Download the Project
```bash
cd booking-application
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/booking-app
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# On Linux/Mac
mongod

# On Windows, start MongoDB service
```

Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Create Admin User

In a new terminal, run:
```bash
cd backend
npm run create-admin
```

Or with custom credentials:
```bash
npm run create-admin admin@example.com admin123 Admin
```

### 4. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=your-razorpay-key-id
```

Start the frontend:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### 5. Access the Application

- **User Panel**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/dashboard
- **Admin Login**: Use the credentials you created in step 3

## Razorpay Setup

1. Sign up at https://razorpay.com
2. Get your API keys from the dashboard
3. Add them to both backend and frontend `.env` files
4. For testing, use Razorpay test keys

## MongoDB Atlas Setup (Cloud)

If using MongoDB Atlas instead of local MongoDB:

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/booking-app
   ```

## Testing the Application

1. Register a new user account
2. Browse attractions (create some via admin panel first)
3. Book tickets
4. Test payment flow (use Razorpay test mode)
5. View bookings in "My Bookings"
6. Login as admin to manage attractions and bookings

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists and has correct values
- Check if port 5000 is available

### Frontend won't connect to backend
- Verify backend is running
- Check `REACT_APP_API_URL` in frontend `.env`
- Check CORS settings in backend

### Payment not working
- Verify Razorpay keys are correct
- Check Razorpay dashboard for test mode settings
- Ensure Razorpay script is loaded (check browser console)

### Admin user not created
- Ensure MongoDB is running
- Check database connection
- Verify user doesn't already exist

## Production Deployment

### Backend
1. Set environment variables on hosting platform
2. Use MongoDB Atlas or managed MongoDB
3. Update CORS to allow your frontend domain
4. Use strong JWT_SECRET

### Frontend
1. Update `REACT_APP_API_URL` to production backend URL
2. Build: `npm run build`
3. Deploy `build` folder to hosting platform

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use strong passwords
- [ ] Enable HTTPS in production
- [ ] Set up proper CORS
- [ ] Use environment variables (never commit .env)
- [ ] Enable MongoDB authentication
- [ ] Set up rate limiting
- [ ] Regular security updates


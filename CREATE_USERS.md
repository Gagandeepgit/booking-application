# How to Create Admin and User Accounts

## Method 1: Using Command Line Scripts (Recommended)

### Create Admin User

```bash
cd backend
npm run create-admin
```

**With custom credentials:**
```bash
npm run create-admin admin@example.com admin123 "Admin Name" "+1234567890"
```

**Default Admin Credentials:**
- Email: `admin@example.com`
- Password: `admin123`
- Name: `Admin User`

### Create Regular User

```bash
cd backend
npm run create-user
```

**With custom credentials:**
```bash
npm run create-user user@example.com user123 "User Name" "+1234567890" USER
```

**Create Admin via script:**
```bash
npm run create-user admin2@example.com admin123 "Admin 2" "" ADMIN
```

**Default User Credentials:**
- Email: `user@example.com`
- Password: `user123`
- Name: `Test User`
- Role: `USER`

## Method 2: Using API Endpoint (Admin Only)

### Prerequisites
- Must be logged in as admin
- Get your JWT token from login response

### Create User via API

```bash
curl -X POST http://localhost:5000/api/admin/users/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "New User",
    "email": "newuser@example.com",
    "password": "password123",
    "phone": "+1234567890",
    "role": "USER"
  }'
```

**Create Admin via API:**
```bash
curl -X POST http://localhost:5000/api/admin/users/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "New Admin",
    "email": "newadmin@example.com",
    "password": "admin123",
    "phone": "+1234567890",
    "role": "ADMIN"
  }'
```

## Method 3: Using Registration (Public - Creates Regular Users Only)

### Via Frontend
1. Go to `/register`
2. Fill in the form
3. User will be created with `USER` role

### Via API
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "phone": "+1234567890"
  }'
```

## Quick Setup Guide

### Step 1: Start MongoDB
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env file
```

### Step 2: Start Backend Server
```bash
cd backend
npm install
npm run dev
```

### Step 3: Create Admin User
```bash
# In a new terminal
cd backend
npm run create-admin
```

### Step 4: Create Test User (Optional)
```bash
npm run create-user
```

### Step 5: Login
- **Admin**: Go to `http://localhost:3000/admin/login`
  - Email: `admin@example.com`
  - Password: `admin123`

- **User**: Go to `http://localhost:3000/login`
  - Email: `user@example.com`
  - Password: `user123`

## Script Usage Examples

### Create Multiple Admins
```bash
npm run create-admin admin1@example.com admin123 "Admin One"
npm run create-admin admin2@example.com admin123 "Admin Two"
npm run create-admin admin3@example.com admin123 "Admin Three"
```

### Create Multiple Users
```bash
npm run create-user user1@example.com user123 "User One"
npm run create-user user2@example.com user123 "User Two"
npm run create-user user3@example.com user123 "User Three"
```

## Troubleshooting

### Error: "Admin user already exists"
- The email is already registered
- Use a different email or update existing user

### Error: "MongoDB connection failed"
- Make sure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- Verify connection string is correct

### Error: "Cannot find module"
- Run `npm install` in backend directory
- Make sure you're in the correct directory

### Script doesn't work
- Make sure MongoDB is running
- Check `.env` file exists with `MONGODB_URI`
- Verify Node.js is installed (`node --version`)

## Security Notes

⚠️ **Important:**
- Change default passwords in production
- Use strong passwords (min 6 characters, but recommend 12+)
- Don't commit `.env` file to version control
- Use environment variables for sensitive data
- Admin accounts should have strong passwords

## Default Credentials Summary

### Admin Account
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Login URL**: `/admin/login`

### User Account
- **Email**: `user@example.com`
- **Password**: `user123`
- **Login URL**: `/login`

**Note**: These are default credentials for development. Change them in production!


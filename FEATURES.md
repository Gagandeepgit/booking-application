# Application Features Guide

## ✅ Admin Features

### 1. Add Attraction
- **Location**: `/admin/attractions`
- **How to Access**: 
  1. Login as admin at `/admin/login`
  2. Navigate to "Admin" → "Manage Attractions" or go to `/admin/attractions`
- **Add Button**: 
  - Large purple button at top right: **"+ Add New Attraction"**
  - Click to show the form
  - Button changes to "✕ Cancel" when form is open
- **Form Fields**:
  - Title (required)
  - Category (dropdown: Adventure, Nature, Historical, etc.)
  - Location (required)
  - Description (required)
  - Images (URLs - can add multiple)
  - Ticket Types (can add multiple):
    - Ticket Name (e.g., Adult, Child)
    - Price (number)
    - Available Quantity (number)
- **Submit**: Click "✅ Create Attraction" button

### 2. Edit Attraction
- Click "✏️ Edit" button on any attraction card
- Form opens with pre-filled data
- Modify and click "💾 Update Attraction"

### 3. Delete Attraction
- Click "🗑️ Delete" button on any attraction card
- Confirms before deleting (sets isActive to false)

## ✅ User/Visitor Features

### 1. View Attractions
- **Location**: `/attractions`
- Browse all available attractions
- Search by name, location, or description
- Filter by category
- Click any card to view details

### 2. View Attraction Details
- **Location**: `/attractions/:id`
- See full description, images, and ticket options
- View ticket prices and availability

### 3. Book Tickets
- **Prerequisites**: Must be logged in
- **Steps**:
  1. Go to `/attractions`
  2. Click on any attraction
  3. Click "Book Now →" button (if logged in)
  4. If not logged in, click "Login" first
- **Booking Page** (`/booking/:id`):
  - Select date (up to 90 days ahead)
  - Choose ticket types and quantities
  - Select payment method:
    - **Online Payment (Razorpay)**: Pay immediately
    - **Cash Payment**: Pay at counter (admin confirms later)
  - Click "💳 Pay Now" or "✓ Confirm Booking"
- **After Booking**:
  - Online payment: Razorpay popup opens
  - Cash payment: Booking created, pay at counter
  - View booking in "My Bookings"

### 4. My Bookings
- **Location**: `/my-bookings`
- View all your bookings
- See booking status and payment status
- Download e-ticket (for paid bookings)

## 🔐 Authentication

### Admin Login
- **URL**: `/admin/login`
- **Features**: 
  - Validates admin role
  - Redirects to `/admin/dashboard` on success
  - Shows error if non-admin tries to login

### User Login
- **URL**: `/login`
- **Features**:
  - Regular user login
  - Redirects to home page
  - If admin logs in here, redirects to admin dashboard

## 🎯 Quick Start Guide

### For Admin:
1. Login at `/admin/login`
2. Go to `/admin/attractions`
3. Click **"+ Add New Attraction"** button (top right)
4. Fill the form:
   - Title: "Grand Canyon Tour"
   - Category: "Nature"
   - Location: "Arizona, USA"
   - Description: "Amazing views..."
   - Add image URL: `https://example.com/image.jpg`
   - Add ticket type:
     - Name: "Adult"
     - Price: 500
     - Available: 100
5. Click "✅ Create Attraction"
6. Attraction appears in the list

### For User:
1. Register/Login at `/login`
2. Browse attractions at `/attractions`
3. Click on any attraction
4. Click "Book Now →"
5. Select date and tickets
6. Choose payment method
7. Complete booking

## 🐛 Troubleshooting

### Admin can't see "Add" button?
- Make sure you're logged in as admin
- Check URL is `/admin/attractions`
- Button is at top right corner
- Try refreshing the page

### User can't book tickets?
- Must be logged in first
- Go to `/login` if not logged in
- After login, go to `/attractions`
- Click on attraction → Click "Book Now"

### Form not showing?
- Click the "+ Add New Attraction" button
- Form should slide down with animation
- If not, check browser console for errors

### Booking page not accessible?
- Must be logged in
- URL format: `/booking/:id` (where :id is attraction ID)
- Access via "Book Now" button on attraction detail page

## 📝 Notes

- All forms have validation
- Images can be URLs (for now - can add file upload later)
- Ticket availability updates after payment confirmation
- Cash payments require admin confirmation
- Admin can see all attractions (active and inactive)
- Users only see active attractions


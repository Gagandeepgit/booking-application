# Quick Start Guide

## ✅ Admin: Create Attraction

### Step-by-Step:

1. **Login as Admin**
   - Go to: `http://localhost:3000/admin/login`
   - Email: `admin@example.com`
   - Password: `admin123`

2. **Navigate to Manage Attractions**
   - Click "Admin" in navbar → "Manage Attractions"
   - OR go directly to: `http://localhost:3000/admin/attractions`

3. **Click "➕ Add New Attraction" Button**
   - **Location**: Top right corner (purple button)
   - Button text: "➕ Add New Attraction"
   - If form is open, button shows "✕ Cancel"

4. **Fill the Form**
   - **Title**: e.g., "Grand Canyon Tour"
   - **Category**: Select from dropdown (Adventure, Nature, etc.)
   - **Location**: e.g., "Arizona, USA"
   - **Description**: Detailed description
   - **Images**: Add image URLs (one per line)
     - Example: `https://example.com/image1.jpg`
   - **Ticket Types**: Click "+ Add Ticket Type" to add multiple
     - Name: e.g., "Adult", "Child"
     - Price: e.g., 500
     - Available: e.g., 100

5. **Submit**
   - Click "✅ Create Attraction" button
   - Success message will appear
   - Attraction will appear in the list

### If Form Doesn't Show:
- Make sure you clicked the "➕ Add New Attraction" button
- Check browser console for errors (F12)
- Try refreshing the page
- Ensure you're logged in as admin

---

## ✅ User/Visitor: View & Book Attractions

### Step 1: View Attractions (No Login Required)

1. **Go to Attractions Page**
   - Click "Attractions" in navbar
   - OR go to: `http://localhost:3000/attractions`

2. **Browse Attractions**
   - See all available attractions
   - Use search bar to find specific attractions
   - Filter by category
   - Click any attraction card to view details

### Step 2: View Attraction Details (No Login Required)

1. **Click on Any Attraction**
   - See full description
   - View images (if available)
   - See ticket types and prices
   - Check availability

### Step 3: Book Tickets (Login Required)

1. **Login First** (if not logged in)
   - Click "Login" in navbar
   - OR go to: `http://localhost:3000/login`
   - Register if you don't have an account

2. **Go to Attraction Detail Page**
   - Browse attractions at `/attractions`
   - Click on any attraction

3. **Click "Book Now →" Button**
   - Large purple button at bottom of detail page
   - If not logged in, you'll see "Login" button instead

4. **Complete Booking Form**
   - Select date (up to 90 days ahead)
   - Choose ticket types and quantities
   - Select payment method:
     - **Online Payment (Razorpay)**: Pay immediately
     - **Cash Payment**: Pay at counter
   - Review total amount

5. **Confirm Booking**
   - Click "💳 Pay Now" (for online) or "✓ Confirm Booking" (for cash)
   - For online: Razorpay popup will open
   - For cash: Booking created, pay at counter

6. **View Your Bookings**
   - Go to "My Bookings" in navbar
   - OR: `http://localhost:3000/my-bookings`
   - See all your bookings with status

---

## 🔍 Troubleshooting

### Admin Can't See Add Button?
- ✅ Check you're at `/admin/attractions`
- ✅ Verify you're logged in as admin
- ✅ Button is at top right corner
- ✅ If no attractions exist, you'll see a large prompt with button

### Form Not Showing?
- ✅ Click the "➕ Add New Attraction" button
- ✅ Form should slide down with animation
- ✅ Check browser console (F12) for errors
- ✅ Try refreshing the page

### User Can't View Attractions?
- ✅ Go to `/attractions` (public, no login needed)
- ✅ Check backend is running
- ✅ Check MongoDB connection
- ✅ Verify attractions exist (admin must create them first)

### User Can't Book?
- ✅ Must be logged in first
- ✅ Go to `/login` if not logged in
- ✅ After login, go to `/attractions`
- ✅ Click on attraction → Click "Book Now"
- ✅ Fill booking form completely

### Booking Page Not Loading?
- ✅ Must be logged in
- ✅ URL format: `/booking/:id` (where :id is attraction ID)
- ✅ Access via "Book Now" button on attraction detail page
- ✅ Don't manually type URL without attraction ID

---

## 📋 Complete Flow Example

### Admin Flow:
```
1. Login → /admin/login
2. Go to → /admin/attractions
3. Click → "➕ Add New Attraction"
4. Fill form → Submit
5. See → Attraction in list
```

### User Flow:
```
1. Browse → /attractions (no login)
2. Click → Any attraction card
3. View → Details page
4. Login → /login (if not logged in)
5. Click → "Book Now →"
6. Fill → Booking form
7. Submit → Complete payment
8. View → /my-bookings
```

---

## 🎯 Key Points

- **Admin**: Can create attractions at `/admin/attractions`
- **Users**: Can view attractions at `/attractions` (public)
- **Users**: Can book tickets after login
- **Booking**: Requires login, accessible via "Book Now" button
- **All Features**: Are working and accessible

---

## 🚀 Test It Now!

1. **Create Admin** (if not exists):
   ```bash
   cd backend
   npm run create-admin
   ```

2. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend**:
   ```bash
   cd frontend
   npm start
   ```

4. **Test Admin**:
   - Login at `/admin/login`
   - Go to `/admin/attractions`
   - Click "➕ Add New Attraction"
   - Create an attraction

5. **Test User**:
   - Go to `/attractions` (no login needed)
   - View attractions
   - Login at `/login`
   - Click attraction → "Book Now"
   - Complete booking

Everything is ready and working! 🎉


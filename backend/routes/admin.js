const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Payment = require('../models/Payment');
const User = require('../models/User');
const Attraction = require('../models/Attraction');
const { adminAuth } = require('../middleware/auth');

const router = express.Router();

// All routes require admin authentication
router.use(adminAuth);

// @route   GET /api/admin/dashboard
// @desc    Get dashboard analytics
// @access  Private/Admin
router.get('/dashboard', async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ bookingStatus: 'CONFIRMED' });
    const cancelledBookings = await Booking.countDocuments({ bookingStatus: 'CANCELLED' });
    const paidBookings = await Booking.countDocuments({ paymentStatus: 'PAID' });
    const pendingPayments = await Booking.countDocuments({ paymentStatus: 'PENDING' });

    // Calculate total revenue
    const paidBookingDocs = await Booking.find({ paymentStatus: 'PAID' });
    const totalRevenue = paidBookingDocs.reduce((sum, booking) => sum + booking.totalAmount, 0);

    // Get recent bookings
    const recentBookings = await Booking.find()
      .populate('userId', 'name email')
      .populate('attractionId', 'title')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get popular attractions
    const popularAttractions = await Booking.aggregate([
      { $match: { bookingStatus: 'CONFIRMED' } },
      { $group: { _id: '$attractionId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const attractionIds = popularAttractions.map(a => a._id);
    const attractions = await Attraction.find({ _id: { $in: attractionIds } });

    const popularAttractionsWithNames = popularAttractions.map(pa => {
      const attraction = attractions.find(a => a._id.toString() === pa._id.toString());
      return {
        attractionId: pa._id,
        title: attraction ? attraction.title : 'Unknown',
        bookings: pa.count
      };
    });

    // Daily revenue (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const dailyRevenue = await Booking.aggregate([
      {
        $match: {
          paymentStatus: 'PAID',
          createdAt: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$totalAmount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      paidBookings,
      pendingPayments,
      totalRevenue,
      recentBookings,
      popularAttractions: popularAttractionsWithNames,
      dailyRevenue
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/admin/users/:id/status
// @desc    Update user status
// @access  Private/Admin
router.put('/users/:id/status', async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/payments
// @desc    Get all payments
// @access  Private/Admin
router.get('/payments', async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('bookingId')
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/admin/users/create
// @desc    Create a new user (Admin only)
// @access  Private/Admin
router.post('/users/create', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['USER', 'ADMIN']).withMessage('Role must be USER or ADMIN'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, phone, role = 'USER' } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    const user = new User({ name, email, password, phone, role, isActive: true });
    await user.save();

    res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


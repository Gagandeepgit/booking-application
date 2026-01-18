const express = require('express');
const Booking = require('../models/Booking');
const Attraction = require('../models/Attraction');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { attractionId, bookingDate, tickets, paymentMethod } = req.body;

    // Validate attraction
    const attraction = await Attraction.findById(attractionId);
    if (!attraction || !attraction.isActive) {
      return res.status(404).json({ message: 'Attraction not found' });
    }

    // Calculate total amount and validate ticket availability
    let totalAmount = 0;
    for (const ticket of tickets) {
      const ticketType = attraction.ticketTypes.find(t => t.name === ticket.type);
      if (!ticketType) {
        return res.status(400).json({ message: `Ticket type ${ticket.type} not found` });
      }
      if (ticketType.availableQuantity < ticket.quantity) {
        return res.status(400).json({ message: `Insufficient tickets for ${ticket.type}` });
      }
      totalAmount += ticketType.price * ticket.quantity;
    }

    // Create booking
    const booking = new Booking({
      userId: req.user._id,
      attractionId,
      bookingDate: new Date(bookingDate),
      tickets,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === 'CASH' ? 'PENDING' : 'PENDING',
      bookingStatus: 'CONFIRMED'
    });

    await booking.save();

    // Update ticket availability (only if payment is successful for RAZORPAY, or for CASH we'll update after admin confirmation)
    if (paymentMethod === 'RAZORPAY') {
      // Will be updated after payment verification
    }

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings
// @desc    Get user's bookings
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id })
      .populate('attractionId', 'title location images')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('attractionId')
      .populate('userId', 'name email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns the booking or is admin
    if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings/admin/all
// @desc    Get all bookings (Admin only)
// @access  Private/Admin
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('userId', 'name email phone')
      .populate('attractionId', 'title location')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status (Admin only)
// @access  Private/Admin
router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { bookingStatus, paymentStatus } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus, paymentStatus },
      { new: true }
    ).populate('attractionId').populate('userId');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Attraction = require('../models/Attraction');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// @route   POST /api/payments/create-order
// @desc    Create Razorpay order
// @access  Private
router.post('/create-order', auth, async (req, res) => {
  try {
    const { bookingId, amount } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const options = {
      amount: amount * 100, // Amount in paise
      currency: 'INR',
      receipt: `receipt_${bookingId}`,
      notes: {
        bookingId: bookingId.toString(),
        userId: req.user._id.toString()
      }
    };

    const order = await razorpay.orders.create(options);

    // Create payment record
    const payment = new Payment({
      bookingId,
      razorpayOrderId: order.id,
      amount,
      currency: 'INR',
      status: 'PENDING'
    });
    await payment.save();

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/payments/verify
// @desc    Verify Razorpay payment
// @access  Private
router.post('/verify', auth, async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId } = req.body;

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (generatedSignature !== razorpaySignature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Update payment record
    const payment = await Payment.findOne({ razorpayOrderId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    payment.razorpayPaymentId = razorpayPaymentId;
    payment.razorpaySignature = razorpaySignature;
    payment.status = 'SUCCESS';
    await payment.save();

    // Update booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.paymentStatus = 'PAID';
    booking.transactionId = razorpayPaymentId;
    await booking.save();

    // Update ticket availability
    const attraction = await Attraction.findById(booking.attractionId);
    for (const ticket of booking.tickets) {
      const ticketType = attraction.ticketTypes.find(t => t.name === ticket.type);
      if (ticketType) {
        ticketType.availableQuantity -= ticket.quantity;
      }
    }
    await attraction.save();

    res.json({ message: 'Payment verified successfully', booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/payments/cash-confirm
// @desc    Confirm cash payment (Admin only)
// @access  Private/Admin
router.post('/cash-confirm', adminAuth, async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.paymentMethod !== 'CASH') {
      return res.status(400).json({ message: 'This is not a cash payment' });
    }

    booking.paymentStatus = 'PAID';
    booking.transactionId = `CASH_${Date.now()}`;
    await booking.save();

    // Update ticket availability
    const attraction = await Attraction.findById(booking.attractionId);
    for (const ticket of booking.tickets) {
      const ticketType = attraction.ticketTypes.find(t => t.name === ticket.type);
      if (ticketType) {
        ticketType.availableQuantity -= ticket.quantity;
      }
    }
    await attraction.save();

    // Create payment record
    const payment = new Payment({
      bookingId,
      amount: booking.totalAmount,
      currency: 'INR',
      status: 'SUCCESS'
    });
    await payment.save();

    res.json({ message: 'Cash payment confirmed', booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


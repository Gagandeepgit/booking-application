const express = require('express');
const Attraction = require('../models/Attraction');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/attractions
// @desc    Get all active attractions
// @access  Public
router.get('/', async (req, res) => {
  try {
    const attractions = await Attraction.find({ isActive: true })
      .select('-__v')
      .sort({ createdAt: -1 });
    res.json(attractions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/attractions/admin/all
// @desc    Get all attractions (including inactive) - Admin only
// @access  Private/Admin
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const attractions = await Attraction.find()
      .select('-__v')
      .sort({ createdAt: -1 });
    res.json(attractions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/attractions/:id
// @desc    Get single attraction
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const attraction = await Attraction.findById(req.params.id);
    if (!attraction || !attraction.isActive) {
      return res.status(404).json({ message: 'Attraction not found' });
    }
    res.json(attraction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/attractions
// @desc    Create new attraction (Admin only)
// @access  Private/Admin
router.post('/', adminAuth, async (req, res) => {
  try {
    const attraction = new Attraction(req.body);
    await attraction.save();
    res.status(201).json(attraction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/attractions/:id
// @desc    Update attraction (Admin only)
// @access  Private/Admin
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const attraction = await Attraction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!attraction) {
      return res.status(404).json({ message: 'Attraction not found' });
    }
    res.json(attraction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/attractions/:id
// @desc    Delete attraction (Admin only)
// @access  Private/Admin
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const attraction = await Attraction.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!attraction) {
      return res.status(404).json({ message: 'Attraction not found' });
    }
    res.json({ message: 'Attraction deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


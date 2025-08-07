const express = require('express');
const router = express.Router();
const Venue = require('../models/Venue');

// GET /api/venues - Get all venues
router.get('/', async (req, res) => {
  try {
    const venues = await Venue.find({});
    res.json(venues);
  } catch (error) {
    console.error('Error fetching venues:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/venues/:id - Get a specific venue
router.get('/:id', async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ message: 'Venue not found' });
    }
    res.json(venue);
  } catch (error) {
    console.error('Error fetching venue:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 
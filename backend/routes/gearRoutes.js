const express = require('express');
const router = express.Router();
const Gear = require('../models/Gear');

// GET /api/gear - Get all gear
router.get('/', async (req, res) => {
  try {
    const gear = await Gear.find({});
    res.json(gear);
  } catch (error) {
    console.error('Error fetching gear:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/gear/:id - Get a specific gear item
router.get('/:id', async (req, res) => {
  try {
    const gear = await Gear.findById(req.params.id);
    if (!gear) {
      return res.status(404).json({ message: 'Gear not found' });
    }
    res.json(gear);
  } catch (error) {
    console.error('Error fetching gear:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 
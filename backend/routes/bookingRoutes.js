const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookingById,
  updateBooking,
  cancelBooking,
  getMyBookings
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// Protected routes - require authentication
router.use(protect);

// GET /api/bookings - Get all bookings for current user
router.get('/', getMyBookings);

// POST /api/bookings - Create a new booking
router.post('/', createBooking);

// GET /api/bookings/:id - Get a specific booking
router.get('/:id', getBookingById);

// PUT /api/bookings/:id - Update booking status
router.put('/:id', updateBooking);

// DELETE /api/bookings/:id - Cancel a booking
router.delete('/:id', cancelBooking);

module.exports = router; 
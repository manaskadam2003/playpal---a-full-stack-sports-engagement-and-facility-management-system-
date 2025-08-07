const express = require('express');
const router = express.Router();
const {
  createRental,
  getMyRentals,
  getRentalById,
  updateRental,
  cancelRental
} = require('../controllers/rentalController');
const { protect } = require('../middleware/auth');

// All rental routes require authentication
router.use(protect);

router.route('/')
  .post(createRental)
  .get(getMyRentals);

router.route('/:id')
  .get(getRentalById)
  .put(updateRental)
  .delete(cancelRental);

module.exports = router; 
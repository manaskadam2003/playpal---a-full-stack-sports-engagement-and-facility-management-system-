const Booking = require('../models/Booking');
const Venue = require('../models/Venue');
const mongoose = require('mongoose');

// Function to validate MongoDB ID
const isValidObjectId = (id) => {
  if (!id) return false;
  try {
    if (typeof id === 'string') {
      return /^[0-9a-fA-F]{24}$/.test(id);
    }
    if (id instanceof mongoose.Types.ObjectId) {
      return true;
    }
    new mongoose.Types.ObjectId(id);
    return true;
  } catch (error) {
    console.error('Invalid ObjectId format:', error.message);
    return false;
  }
};

// Helper function to convert frontend IDs to valid MongoDB IDs
const getMongoId = (id) => {
  console.log(`getMongoId called with id: ${id}, type: ${typeof id}`);
  
  if (!id) {
    console.error('Empty or null ID provided');
    return null;
  }
  
  // If it's already a valid ObjectId format, return it as is
  if (typeof id === 'string' && /^[0-9a-fA-F]{24}$/.test(id)) {
    return id;
  }
  
  // Check if id starts with 'v' or 'g' followed by a number (frontend format)
  if (typeof id === 'string' && /^[vg]\d+$/.test(id)) {
    // If it's a frontend ID, lookup the corresponding MongoDB ID
    // This should be replaced with an actual mapping in production
    const demoIds = {
      // Venue IDs
      v1: '65f2a6c2b5cdd7f1b8b0e6a1',
      v2: '65f2a6c2b5cdd7f1b8b0e6a2',
      v3: '65f2a6c2b5cdd7f1b8b0e6a3',
      v4: '65f2a6c2b5cdd7f1b8b0e6a4',
      v5: '65f2a6c2b5cdd7f1b8b0e6a5',
      v6: '65f2a6c2b5cdd7f1b8b0e6a6',
      v7: '65f2a6c2b5cdd7f1b8b0e6a7',
      v8: '65f2a6c2b5cdd7f1b8b0e6a8',
      v9: '65f2a6c2b5cdd7f1b8b0e6a9',
      v10: '65f2a6c2b5cdd7f1b8b0e6aa',
      // Gear IDs
      g1: '65f2a6c2b5cdd7f1b8b0e6b1',
      g2: '65f2a6c2b5cdd7f1b8b0e6b2',
      g3: '65f2a6c2b5cdd7f1b8b0e6b3',
      g4: '65f2a6c2b5cdd7f1b8b0e6b4',
      g5: '65f2a6c2b5cdd7f1b8b0e6b5'
    };
    
    // If the ID is in our mapping, return the mapped ID
    if (demoIds[id]) {
      console.log(`Converted ${id} to ${demoIds[id]}`);
      return demoIds[id];
    }
    
    // If not found in mapping, generate a consistent MongoDB ID for this ID
    // This ensures the same frontend ID always gets the same MongoDB ID
    console.log(`ID ${id} not found in mapping, generating consistent ID`);
    const consistentId = '65f2a6c2b5cdd7f1b8b0e' + id.substring(1).padStart(3, '0');
    console.log(`Generated ID: ${consistentId}`);
    return consistentId;
  }
  
  // If id is a number, convert to string
  if (typeof id === 'number') {
    return id.toString();
  }
  
  // If id is an object with an _id field (like a Mongoose document)
  if (id && typeof id === 'object' && id._id) {
    return id._id.toString();
  }
  
  // Return the original id if we can't convert it
  return id;
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { venueId, date, timeSlot, sport } = req.body;
    
    // Check if venueId is provided
    if (!venueId) {
      return res.status(400).json({ 
        message: 'Venue ID is required', 
        details: 'Please provide a valid venue ID'
      });
    }
    
    // Convert venue ID if necessary
    const mongoVenueId = getMongoId(venueId);
    console.log(`Creating booking with venue ID: ${venueId} (Mongo ID: ${mongoVenueId})`);
    
    // Validate MongoDB ObjectId
    if (!mongoVenueId || !isValidObjectId(mongoVenueId)) {
      return res.status(400).json({ 
        message: 'Invalid venue ID format', 
        details: 'The venue ID is not properly formatted'
      });
    }
    
    // First verify venue exists - use direct MongoDB query instead of Mongoose
    const venue = await mongoose.connection.collection('venues').findOne({ 
      _id: new mongoose.Types.ObjectId(mongoVenueId) 
    });
    
    if (!venue) {
      console.log(`Venue not found with ID: ${mongoVenueId}`);
      return res.status(404).json({ message: 'Venue not found' });
    }
    
    console.log(`Venue found: ${venue.name}`);
    
    // Create the booking
    const booking = await Booking.create({
      user: req.user._id,
      venue: new mongoose.Types.ObjectId(mongoVenueId),
      date,
      timeSlot,
      sport,
      price: venue.price,
      status: 'confirmed'
    });
    
    // Return the booking with populated venue (manually populate since we're using direct MongoDB query)
    booking.venue = venue;
    
    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.log('Booking error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all bookings for current user
// @route   GET /api/bookings
// @access  Private
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('venue', 'name address image')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res) => {
  try {
    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid booking ID format', 
        details: 'The booking ID is not properly formatted'
      });
    }
    
    const booking = await Booking.findById(req.params.id)
      .populate('venue')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Make sure user owns the booking or is admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to access this booking' });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
exports.updateBooking = async (req, res) => {
  try {
    const { status } = req.body;

    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid booking ID format', 
        details: 'The booking ID is not properly formatted'
      });
    }

    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check ownership
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }

    // Update booking
    booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('venue', 'name address image');

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid booking ID format', 
        details: 'The booking ID is not properly formatted'
      });
    }
    
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check ownership
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    // Update status to cancelled
    await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 
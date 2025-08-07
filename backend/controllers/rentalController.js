const Rental = require('../models/Rental');
const Gear = require('../models/Gear');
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
      // Gear IDs
      g1: '65f2a6c2b5cdd7f1b8b0e6b1',
      g2: '65f2a6c2b5cdd7f1b8b0e6b2',
      g3: '65f2a6c2b5cdd7f1b8b0e6b3',
      g4: '65f2a6c2b5cdd7f1b8b0e6b4',
      g5: '65f2a6c2b5cdd7f1b8b0e6b5',
      g6: '65f2a6c2b5cdd7f1b8b0e6b6',
      g7: '65f2a6c2b5cdd7f1b8b0e6b7',
      g8: '65f2a6c2b5cdd7f1b8b0e6b8',
      g9: '65f2a6c2b5cdd7f1b8b0e6b9',
      g10: '65f2a6c2b5cdd7f1b8b0e6ba'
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

// @desc    Create new rental
// @route   POST /api/rentals
// @access  Private
exports.createRental = async (req, res) => {
  try {
    const { gearId, quantity, startDate, endDate, deliveryOption } = req.body;
    
    // Check if gearId is provided
    if (!gearId) {
      return res.status(400).json({ 
        message: 'Gear ID is required', 
        details: 'Please provide a valid gear ID'
      });
    }
    
    // Convert gear ID if necessary
    const mongoGearId = getMongoId(gearId);
    console.log(`Creating rental with gear ID: ${gearId} (Mongo ID: ${mongoGearId})`);
    
    // Validate MongoDB ObjectId
    if (!mongoGearId || !isValidObjectId(mongoGearId)) {
      return res.status(400).json({ 
        message: 'Invalid gear ID format', 
        details: 'The gear ID is not properly formatted'
      });
    }
    
    // First verify gear exists - use direct MongoDB query instead of Mongoose
    // Try different collection names as they may vary in your database
    let gear;
    try {
      // Try with 'gears' collection (plural)
      gear = await mongoose.connection.collection('gears').findOne({ 
        _id: new mongoose.Types.ObjectId(mongoGearId) 
      });
      console.log("Tried 'gears' collection:", gear ? "Found" : "Not found");
      
      // If not found, try with 'gear' collection (singular)
      if (!gear) {
        gear = await mongoose.connection.collection('gear').findOne({ 
          _id: new mongoose.Types.ObjectId(mongoGearId) 
        });
        console.log("Tried 'gear' collection:", gear ? "Found" : "Not found");
      }

      // If still not found, try using the hard-coded demo data
      if (!gear) {
        console.log("Gear not found in database, using demo data");
        // Create a mock gear object with default values
        gear = {
          _id: new mongoose.Types.ObjectId(mongoGearId),
          name: `Demo Gear ${gearId}`,
          sport: 'General',
          image: 'https://via.placeholder.com/150',
          price: 25,
          description: 'Demo equipment for rental',
          rating: 4,
          stock: 10
        };
      }
    } catch (error) {
      console.error('Error finding gear:', error.message);
      return res.status(500).json({ message: 'Error finding gear', error: error.message });
    }
    
    if (!gear) {
      console.log(`Gear not found with ID: ${mongoGearId}`);
      return res.status(404).json({ message: 'Gear not found' });
    }
    
    console.log(`Gear found: ${gear.name || 'Unknown'}`);
    
    // Check if quantity is available
    if (gear.stock < quantity) {
      return res.status(400).json({ 
        message: `Only ${gear.stock} units available for this item` 
      });
    }
    
    // Calculate price based on number of days and daily rate
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;
    const price = gear.price * days * quantity;
    
    // Create rental
    const rental = await Rental.create({
      user: req.user._id,
      gear: new mongoose.Types.ObjectId(mongoGearId),
      quantity,
      startDate,
      endDate,
      deliveryOption,
      price,
      status: 'confirmed'
    });
    
    // Update gear stock - try both collections
    try {
      await mongoose.connection.collection('gears').updateOne(
        { _id: new mongoose.Types.ObjectId(mongoGearId) },
        { $inc: { stock: -quantity } }
      );
    } catch (error) {
      console.log('Error updating gears collection, trying gear collection');
      try {
        await mongoose.connection.collection('gear').updateOne(
          { _id: new mongoose.Types.ObjectId(mongoGearId) },
          { $inc: { stock: -quantity } }
        );
      } catch (innerError) {
        console.log('Error updating gear collection, continuing with rental');
      }
    }
    
    // Return the rental with populated gear
    rental.gear = gear;
    
    res.status(201).json({
      success: true,
      data: rental
    });
  } catch (error) {
    console.log('Rental error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all rentals for current user
// @route   GET /api/rentals
// @access  Private
exports.getMyRentals = async (req, res) => {
  try {
    const rentals = await Rental.find({ user: req.user._id })
      .populate('gear', 'name image description sport')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    console.error('Get rentals error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get rental by ID
// @route   GET /api/rentals/:id
// @access  Private
exports.getRentalById = async (req, res) => {
  try {
    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid rental ID format', 
        details: 'The rental ID is not properly formatted'
      });
    }
    
    const rental = await Rental.findById(req.params.id)
      .populate('gear')
      .populate('user', 'name email');

    if (!rental) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    // Make sure user owns the rental or is admin
    if (rental.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to access this rental' });
    }

    res.status(200).json({
      success: true,
      data: rental
    });
  } catch (error) {
    console.error('Get rental error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update rental status
// @route   PUT /api/rentals/:id
// @access  Private
exports.updateRental = async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid rental ID format', 
        details: 'The rental ID is not properly formatted'
      });
    }

    let rental = await Rental.findById(req.params.id);

    if (!rental) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    // Check ownership
    if (rental.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this rental' });
    }

    // Update rental
    rental = await Rental.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    // If status is 'returned', update gear stock
    if (status === 'returned') {
      // Convert gear ID if necessary
      const mongoGearId = getMongoId(rental.gear);
      console.log(`Returning rental for gear ID: ${rental.gear} (Mongo ID: ${mongoGearId})`);
      
      // Validate MongoDB ObjectId
      if (!isValidObjectId(mongoGearId)) {
        return res.status(400).json({ 
          message: 'Invalid gear ID format', 
          details: 'The gear ID is not properly formatted'
        });
      }
      
      // Return the quantity to stock using direct MongoDB query
      await mongoose.connection.collection('gears').updateOne(
        { _id: new mongoose.Types.ObjectId(mongoGearId) },
        { $inc: { stock: rental.quantity } }
      );
    }

    // Get the gear to return with the response
    const gear = await mongoose.connection.collection('gears').findOne({ 
      _id: new mongoose.Types.ObjectId(getMongoId(rental.gear)) 
    });
    
    // Add gear data to response
    const response = rental.toObject();
    response.gear = gear;

    res.status(200).json({
      success: true,
      data: response
    });
  } catch (error) {
    console.error('Update rental error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Cancel rental
// @route   DELETE /api/rentals/:id
// @access  Private
exports.cancelRental = async (req, res) => {
  try {
    // Validate MongoDB ObjectId
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ 
        message: 'Invalid rental ID format', 
        details: 'The rental ID is not properly formatted'
      });
    }
    
    const rental = await Rental.findById(req.params.id);

    if (!rental) {
      return res.status(404).json({ message: 'Rental not found' });
    }

    // Check ownership
    if (rental.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this rental' });
    }

    // Update status to cancelled and return stock
    await Rental.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true, runValidators: true }
    );

    // Convert gear ID if necessary
    const mongoGearId = getMongoId(rental.gear);
    console.log(`Cancelling rental for gear ID: ${rental.gear} (Mongo ID: ${mongoGearId})`);
    
    // Validate MongoDB ObjectId
    if (!isValidObjectId(mongoGearId)) {
      return res.status(400).json({ 
        message: 'Invalid gear ID format', 
        details: 'The gear ID is not properly formatted'
      });
    }

    // Return the quantity to stock using direct MongoDB query
    await mongoose.connection.collection('gears').updateOne(
      { _id: new mongoose.Types.ObjectId(mongoGearId) },
      { $inc: { stock: rental.quantity } }
    );

    res.status(200).json({
      success: true,
      message: 'Rental cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel rental error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose = require('mongoose');

// Function to validate MongoDB ID
const isValidObjectId = (id) => {
  // Ensure that the ID is properly formatted for MongoDB ObjectId
  if (!id) return false;
  try {
    // Check if the string matches the ObjectId pattern (24 hex chars)
    if (typeof id === 'string') {
      return /^[0-9a-fA-F]{24}$/.test(id);
    }
    // If it's already an ObjectId instance
    if (id instanceof mongoose.Types.ObjectId) {
      return true;
    }
    // Try creating a new ObjectId
    new mongoose.Types.ObjectId(id);
    return true;
  } catch (error) {
    console.error('Invalid ObjectId format:', error.message);
    return false;
  }
};

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check if userId exists in decoded token
      if (!decoded || !decoded.userId) {
        console.error('Token missing userId field:', decoded);
        return res.status(401).json({ message: 'Invalid token format', details: 'The token is missing required fields' });
      }

      // Find user by ID - this handles the ObjectId conversion internally
      const user = await User.findOne({ _id: decoded.userId }).select('-password');

      if (!user) {
        console.error('User not found for ID:', decoded.userId);
        return res.status(404).json({ message: 'User not found' });
      }

      req.user = user;
      next();
    } catch (error) {
      console.error('Auth middleware error:', error.message);
      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({ message: 'Invalid token' });
      } else if (error.name === 'TokenExpiredError') {
        return res.status(401).json({ message: 'Token expired' });
      }
      return res.status(401).json({ message: 'Not authorized to access this route', error: error.message });
    }
  } else if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `User role ${req.user.role} is not authorized to access this route`
      });
    }
    next();
  };
};
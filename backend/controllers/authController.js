const bcrypt = require('bcryptjs');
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

// Generate JWT Token - with proper error handling
const generateToken = (userId) => {
  try {
    // Ensure valid userId before creating token
    if (!isValidObjectId(userId)) {
      throw new Error(`Invalid user ID format: ${userId}`);
    }
    
    return jwt.sign({ userId: userId.toString() }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });
  } catch (error) {
    console.error('Token generation error:', error.message);
    throw error;
  }
};

// Register user
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    console.log('Register attempt:', { name, email, role });

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log('Registration failed: User already exists');
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user'
    });

    if (user) {
      console.log('User registered successfully:', user._id);
      
      // Convert _id to string explicitly
      const userId = user._id.toString();
      
      // Generate token using the string ID
      const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d'
      });
      
      res.status(201).json({
        _id: userId,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        token
      });
    }
  } catch (error) {
    console.error('Registration server error:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', email);

    // Check for user email
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Convert _id to string explicitly
    const userId = user._id.toString();
    
    // Generate token using the string ID
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    // Send response with stringified ID
    res.json({
      _id: userId,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      token
    });
  } catch (error) {
    console.error('Login server error:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    if (!isValidObjectId(req.user._id)) {
      return res.status(400).json({ message: 'Invalid user ID format' });
    }

    const user = await User.findById(req.user._id);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        favoriteSports: user.favoriteSports,
        skillLevel: user.skillLevel
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Get profile server error:', error.message);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}; 
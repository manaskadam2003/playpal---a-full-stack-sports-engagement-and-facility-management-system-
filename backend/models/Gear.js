const mongoose = require('mongoose');

const gearSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add gear name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  image: {
    type: String,
    required: [true, 'Please add an image URL']
  },
  price: {
    type: Number,
    required: [true, 'Please add a daily rental price']
  },
  sport: {
    type: String,
    required: [true, 'Please specify the sport']
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    default: 1
  },
  available: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    rating: Number,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Gear', gearSchema); 
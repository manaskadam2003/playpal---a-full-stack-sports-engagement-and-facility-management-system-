const mongoose = require('mongoose');

const venueSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a venue name'],
    trim: true
  },
  address: {
    type: String,
    required: [true, 'Please add an address']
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
    required: [true, 'Please add an hourly price']
  },
  sports: {
    type: [String],
    required: [true, 'Please add at least one sport']
  },
  availableTimes: {
    type: [String],
    required: [true, 'Please add available time slots']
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

module.exports = mongoose.model('Venue', venueSchema); 
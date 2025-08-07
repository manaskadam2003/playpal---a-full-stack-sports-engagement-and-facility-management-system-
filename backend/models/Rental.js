const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  gear: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Gear',
    required: true
  },
  quantity: {
    type: Number,
    required: [true, 'Please specify quantity'],
    min: 1
  },
  startDate: {
    type: Date,
    required: [true, 'Please specify the rental start date']
  },
  endDate: {
    type: Date,
    required: [true, 'Please specify the rental end date']
  },
  deliveryOption: {
    type: String,
    enum: ['pickup', 'delivery'],
    default: 'pickup'
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled', 'pending', 'returned'],
    default: 'pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Rental', rentalSchema); 
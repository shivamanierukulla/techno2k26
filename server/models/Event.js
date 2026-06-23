const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true
  },
  planet: {
    type: String,
    required: [true, 'Planet name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Event description is required']
  },
  date: {
    type: String,
    required: [true, 'Event date is required']
  },
  time: {
    type: String,
    required: [true, 'Event time is required']
  },
  venue: {
    type: String,
    required: [true, 'Venue is required']
  },
  teamSize: {
    type: String,
    default: 'Individual'
  },
  prizePool: {
    type: String,
    default: 'TBD'
  },
  eligibility: {
    type: String,
    default: 'All college students'
  },
  rules: [{
    type: String
  }],
  coordinators: [{
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String }
  }],
  image: {
    type: String,
    default: ''
  },
  day: {
    type: Number,
    enum: [1, 2, 3],
    required: [true, 'Event day is required']
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  registrationLink: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);

const mongoose = require('mongoose');

const sponsorSchema = new mongoose.Schema({
  sponsorName: {
    type: String,
    required: [true, 'Sponsor name is required'],
    trim: true
  },
  logo: {
    type: String,
    default: ''
  },
  website: {
    type: String,
    default: ''
  },
  tier: {
    type: String,
    enum: ['title', 'gold', 'silver', 'bronze'],
    default: 'bronze'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Sponsor', sponsorSchema);

const Sponsor = require('../models/Sponsor');

// @desc    Get all sponsors
// @route   GET /api/sponsors
// @access  Public
const getSponsors = async (req, res) => {
  try {
    const sponsors = await Sponsor.find().sort({ 
      tier: 1,
      createdAt: -1 
    });
    res.json(sponsors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create sponsor
// @route   POST /api/sponsors
// @access  Admin
const createSponsor = async (req, res) => {
  try {
    const sponsor = new Sponsor(req.body);
    await sponsor.save();
    res.status(201).json(sponsor);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update sponsor
// @route   PUT /api/sponsors/:id
// @access  Admin
const updateSponsor = async (req, res) => {
  try {
    const sponsor = await Sponsor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!sponsor) {
      return res.status(404).json({ message: 'Sponsor not found' });
    }
    res.json(sponsor);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete sponsor
// @route   DELETE /api/sponsors/:id
// @access  Admin
const deleteSponsor = async (req, res) => {
  try {
    const sponsor = await Sponsor.findByIdAndDelete(req.params.id);
    if (!sponsor) {
      return res.status(404).json({ message: 'Sponsor not found' });
    }
    res.json({ message: 'Sponsor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getSponsors, createSponsor, updateSponsor, deleteSponsor };

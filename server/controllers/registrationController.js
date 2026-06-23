const Registration = require('../models/Registration');
const Event = require('../models/Event');

// @desc    Register for an event
// @route   POST /api/register
// @access  Public
const registerForEvent = async (req, res) => {
  try {
    const { name, email, phone, college, branch, year, eventId } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check for duplicate registration
    const existing = await Registration.findOne({ email, eventId });
    if (existing) {
      return res.status(400).json({ message: 'You have already registered for this event' });
    }

    const registration = new Registration({
      name, email, phone, college, branch, year, eventId
    });

    await registration.save();
    res.status(201).json({ message: 'Registration successful!', registration });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already registered for this event' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all registrations
// @route   GET /api/registrations
// @access  Admin
const getRegistrations = async (req, res) => {
  try {
    const { eventId } = req.query;
    const filter = eventId ? { eventId } : {};
    
    const registrations = await Registration.find(filter)
      .populate('eventId', 'title planet')
      .sort({ createdAt: -1 });
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Export registrations as CSV
// @route   GET /api/registrations/export
// @access  Admin
const exportRegistrations = async (req, res) => {
  try {
    const { eventId } = req.query;
    const filter = eventId ? { eventId } : {};

    const registrations = await Registration.find(filter)
      .populate('eventId', 'title planet')
      .sort({ createdAt: -1 })
      .lean();

    const csvData = registrations.map(r => ({
      Name: r.name,
      Email: r.email,
      Phone: r.phone,
      College: r.college,
      Branch: r.branch,
      Year: r.year,
      Event: r.eventId?.title || 'N/A',
      Planet: r.eventId?.planet || 'N/A',
      RegisteredAt: new Date(r.createdAt).toLocaleString()
    }));

    if (csvData.length === 0) {
      return res.status(404).json({ message: 'No registrations found' });
    }

    // Build CSV manually
    const headers = Object.keys(csvData[0]);
    const csvRows = [
      headers.join(','),
      ...csvData.map(row => 
        headers.map(h => `"${(row[h] || '').toString().replace(/"/g, '""')}"`).join(',')
      )
    ];

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=registrations.csv');
    res.send(csvRows.join('\n'));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { registerForEvent, getRegistrations, exportRegistrations };

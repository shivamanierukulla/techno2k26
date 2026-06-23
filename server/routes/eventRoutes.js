const express = require('express');
const router = express.Router();
const { getEvents, getAllEvents, getEvent, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const { auth } = require('../middleware/auth');

// Public routes
router.get('/', getEvents);
router.get('/all', auth, getAllEvents);
router.get('/:id', getEvent);

// Admin routes
router.post('/', auth, createEvent);
router.put('/:id', auth, updateEvent);
router.delete('/:id', auth, deleteEvent);

module.exports = router;

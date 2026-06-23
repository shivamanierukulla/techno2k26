const express = require('express');
const router = express.Router();
const { registerForEvent, getRegistrations, exportRegistrations } = require('../controllers/registrationController');
const { auth } = require('../middleware/auth');

// Public
router.post('/', registerForEvent);

// Admin
router.get('/', auth, getRegistrations);
router.get('/export', auth, exportRegistrations);

module.exports = router;

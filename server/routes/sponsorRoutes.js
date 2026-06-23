const express = require('express');
const router = express.Router();
const { getSponsors, createSponsor, updateSponsor, deleteSponsor } = require('../controllers/sponsorController');
const { auth } = require('../middleware/auth');

// Public
router.get('/', getSponsors);

// Admin
router.post('/', auth, createSponsor);
router.put('/:id', auth, updateSponsor);
router.delete('/:id', auth, deleteSponsor);

module.exports = router;

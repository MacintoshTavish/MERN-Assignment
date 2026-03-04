const express = require('express');
const router = express.Router();
const Place = require('../models/Place');
const auth = require('../middleware/auth');

// GET /api/places - Get all places
router.get('/', auth, async (req, res) => {
    try {
        const places = await Place.find();
        res.json({ success: true, places });
    } catch (err) {
        console.error('Get places error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/places/:id - Get single place
router.get('/:id', auth, async (req, res) => {
    try {
        const place = await Place.findById(req.params.id);

        if (!place) {
            return res.status(404).json({ error: 'Place not found' });
        }

        res.json({ success: true, place });
    } catch (err) {
        console.error('Get place error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// POST /api/places - Create new place (optional, for adding markers)
router.post('/', auth, async (req, res) => {
    try {
        const { name, category, latitude, longitude, address, description, rating, imageUrl } = req.body;

        const place = new Place({
            name,
            category,
            location: {
                type: 'Point',
                coordinates: [longitude, latitude]  // MongoDB uses [lng, lat]
            },
            address,
            description,
            rating,
            imageUrl
        });

        await place.save();

        res.status(201).json({ success: true, place });
    } catch (err) {
        console.error('Create place error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;

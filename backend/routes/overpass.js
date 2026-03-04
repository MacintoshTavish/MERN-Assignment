const express = require('express');
const axios = require('axios');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

// Fetch places from OpenStreetMap Overpass API
router.post('/nearby', authMiddleware, async (req, res) => {
    try {
        const { lat, lon, radius = 5000 } = req.body; // radius in meters

        if (!lat || !lon) {
            return res.status(400).json({ error: 'Latitude and longitude required' });
        }

        // Overpass API query to find restaurants, cafes, historical sites, and trails
        const overpassQuery = `
            [out:json][timeout:25];
            (
                node["amenity"="restaurant"](around:${radius},${lat},${lon});
                node["amenity"="cafe"](around:${radius},${lat},${lon});
                node["tourism"="attraction"](around:${radius},${lat},${lon});
                node["historic"](around:${radius},${lat},${lon});
                node["leisure"="park"](around:${radius},${lat},${lon});
                way["amenity"="restaurant"](around:${radius},${lat},${lon});
                way["amenity"="cafe"](around:${radius},${lat},${lon});
                way["tourism"="attraction"](around:${radius},${lat},${lon});
                way["historic"](around:${radius},${lat},${lon});
                way["leisure"="park"](around:${radius},${lat},${lon});
            );
            out center 100;
        `;

        // Fetch from Overpass API using axios
        const response = await axios.post(
            'https://overpass-api.de/api/interpreter',
            `data=${encodeURIComponent(overpassQuery)}`,
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                timeout: 30000 // 30 second timeout
            }
        );

        const data = response.data;

        // Convert Overpass data to our format
        const places = data.elements.map(element => {
            // Determine category
            let category = 'historical';
            if (element.tags?.amenity === 'restaurant') category = 'restaurant';
            else if (element.tags?.amenity === 'cafe') category = 'cafe';
            else if (element.tags?.leisure === 'park') category = 'trail';

            // Get coordinates
            let coordinates;
            if (element.type === 'node') {
                coordinates = [element.lon, element.lat];
            } else if (element.center) {
                coordinates = [element.center.lon, element.center.lat];
            } else {
                return null; // Skip if no coordinates
            }

            return {
                id: element.id,
                name: element.tags?.name || 'Unnamed Place',
                category: category,
                location: {
                    type: 'Point',
                    coordinates: coordinates
                },
                address: element.tags?.['addr:full'] ||
                         element.tags?.['addr:street'] ||
                         'Address not available',
                description: element.tags?.description ||
                            element.tags?.tourism ||
                            element.tags?.historic ||
                            `${category} in the area`,
                rating: Math.floor(Math.random() * 2 + 3.5), // Random 3.5-5 for demo
                source: 'openstreetmap'
            };
        }).filter(place => place !== null && place.name !== 'Unnamed Place');

        // Limit to 50 places
        const limitedPlaces = places.slice(0, 50);

        res.json({
            success: true,
            count: limitedPlaces.length,
            places: limitedPlaces
        });

    } catch (error) {
        console.error('Overpass API error:', error);
        res.status(500).json({
            error: 'Failed to fetch places from OpenStreetMap',
            message: error.message
        });
    }
});

module.exports = router;

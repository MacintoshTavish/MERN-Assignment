const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['restaurant', 'cafe', 'historical', 'trail'],
        default: 'restaurant'
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],  // [longitude, latitude]
            required: true
        }
    },
    address: String,
    description: String,
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    imageUrl: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create geospatial index for location queries
placeSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Place', placeSchema);

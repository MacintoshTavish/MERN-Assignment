const mongoose = require('mongoose');
require('dotenv').config();

// Import Place model
const Place = require('./models/Place');

// Sample places data (Multiple cities worldwide)
const samplePlaces = [
    // DELHI, INDIA
    {
        name: "Karim's Restaurant",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [77.2300, 28.6517] // [longitude, latitude]
        },
        address: "Gali Kababian, Jama Masjid, Old Delhi",
        description: "Famous for Mughlai cuisine and kebabs since 1913",
        rating: 4.5,
        imageUrl: "https://example.com/karims.jpg"
    },
    {
        name: "India Gate Lawns",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [77.2295, 28.6129]
        },
        address: "Rajpath, India Gate, New Delhi",
        description: "War memorial and popular picnic spot",
        rating: 4.7,
        imageUrl: "https://example.com/indiagate.jpg"
    },
    {
        name: "Blue Tokai Coffee Roasters",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [77.2167, 28.6304]
        },
        address: "Champa Gali, Saidulajab, New Delhi",
        description: "Specialty coffee roasters with artisanal brews",
        rating: 4.6,
        imageUrl: "https://example.com/bluetokai.jpg"
    },
    {
        name: "Lodhi Garden Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [77.2197, 28.5933]
        },
        address: "Lodhi Road, New Delhi",
        description: "Historic garden with Mughal-era tombs and walking paths",
        rating: 4.4,
        imageUrl: "https://example.com/lodhi.jpg"
    },
    {
        name: "Red Fort",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [77.2410, 28.6562]
        },
        address: "Netaji Subhash Marg, Chandni Chowk, Old Delhi",
        description: "UNESCO World Heritage Site - 17th century Mughal fort",
        rating: 4.8,
        imageUrl: "https://example.com/redfort.jpg"
    },
    {
        name: "Bukhara Restaurant",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [77.1895, 28.5967]
        },
        address: "ITC Maurya, Diplomatic Enclave, New Delhi",
        description: "Award-winning North-West Frontier cuisine",
        rating: 4.9,
        imageUrl: "https://example.com/bukhara.jpg"
    },
    {
        name: "Qutub Minar",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [77.1855, 28.5245]
        },
        address: "Seth Sarai, Mehrauli, New Delhi",
        description: "73-meter tall minaret - UNESCO World Heritage Site",
        rating: 4.6,
        imageUrl: "https://example.com/qutub.jpg"
    },
    {
        name: "Connaught Place Cafes",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [77.2195, 28.6315]
        },
        address: "Connaught Place, New Delhi",
        description: "Historic shopping and dining district",
        rating: 4.3,
        imageUrl: "https://example.com/cp.jpg"
    },
    {
        name: "Aravalli Biodiversity Park Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [77.1450, 28.5355]
        },
        address: "Vasant Vihar, New Delhi",
        description: "Nature trail through restored native forest",
        rating: 4.5,
        imageUrl: "https://example.com/aravalli.jpg"
    },
    {
        name: "Sanjay Van Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [77.1800, 28.5500]
        },
        address: "Mehrauli-Mahipalpur Road, New Delhi",
        description: "Urban forest with hiking and bird watching",
        rating: 4.2,
        imageUrl: "https://example.com/sanjayvan.jpg"
    },

    // MUMBAI, INDIA
    {
        name: "Leopold Cafe",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [72.8311, 18.9220]
        },
        address: "Colaba Causeway, Mumbai",
        description: "Iconic cafe since 1871, featured in Shantaram",
        rating: 4.3
    },
    {
        name: "Gateway of India",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [72.8347, 18.9220]
        },
        address: "Apollo Bandar, Colaba, Mumbai",
        description: "Iconic monument built during British Raj",
        rating: 4.6
    },
    {
        name: "Trishna Restaurant",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [72.8265, 18.9401]
        },
        address: "Kala Ghoda, Fort, Mumbai",
        description: "Famous seafood restaurant",
        rating: 4.7
    },
    {
        name: "Sanjay Gandhi National Park",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [72.9144, 19.2147]
        },
        address: "Borivali East, Mumbai",
        description: "Wildlife sanctuary with hiking trails",
        rating: 4.4
    },

    // BANGALORE, INDIA
    {
        name: "MTR Restaurant",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [77.5833, 12.9592]
        },
        address: "Lalbagh Road, Bangalore",
        description: "Legendary South Indian restaurant since 1924",
        rating: 4.5
    },
    {
        name: "Cubbon Park Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [77.5935, 12.9766]
        },
        address: "Kasturba Road, Bangalore",
        description: "Historic park with walking paths",
        rating: 4.3
    },
    {
        name: "Third Wave Coffee",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [77.6101, 12.9352]
        },
        address: "Koramangala, Bangalore",
        description: "Specialty coffee roasters",
        rating: 4.4
    },
    {
        name: "Bangalore Palace",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [77.5926, 12.9986]
        },
        address: "Vasanth Nagar, Bangalore",
        description: "Tudor-style palace built in 1878",
        rating: 4.5
    },

    // NEW YORK, USA
    {
        name: "Katz's Delicatessen",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [-73.9874, 40.7223]
        },
        address: "205 E Houston St, New York",
        description: "Iconic Jewish deli since 1888",
        rating: 4.6
    },
    {
        name: "Central Park Loop",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [-73.9654, 40.7829]
        },
        address: "Central Park, New York",
        description: "6-mile loop through iconic urban park",
        rating: 4.8
    },
    {
        name: "Statue of Liberty",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [-74.0445, 40.6892]
        },
        address: "Liberty Island, New York",
        description: "Iconic symbol of freedom",
        rating: 4.7
    },
    {
        name: "Blue Bottle Coffee",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [-73.9969, 40.7241]
        },
        address: "450 W 15th St, New York",
        description: "Artisan coffee roasters",
        rating: 4.5
    },

    // LONDON, UK
    {
        name: "Dishoom",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [-0.1224, 51.5149]
        },
        address: "12 Upper St Martin's Lane, London",
        description: "Bombay-style cafe and restaurant",
        rating: 4.6
    },
    {
        name: "Hyde Park Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [-0.1657, 51.5074]
        },
        address: "Hyde Park, London",
        description: "Scenic walks through Royal Park",
        rating: 4.5
    },
    {
        name: "Tower of London",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [-0.0759, 51.5081]
        },
        address: "Tower Hill, London",
        description: "Historic castle and UNESCO site",
        rating: 4.7
    },
    {
        name: "Monmouth Coffee",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [-0.1265, 51.5145]
        },
        address: "27 Monmouth St, London",
        description: "Specialty coffee since 1978",
        rating: 4.5
    },

    // TOKYO, JAPAN
    {
        name: "Sukiyabashi Jiro",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [139.7638, 35.6673]
        },
        address: "Ginza, Tokyo",
        description: "3-Michelin-star sushi restaurant",
        rating: 4.9
    },
    {
        name: "Senso-ji Temple",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [139.7966, 35.7148]
        },
        address: "Asakusa, Tokyo",
        description: "Ancient Buddhist temple founded in 628 AD",
        rating: 4.6
    },
    {
        name: "% Arabica Coffee",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [139.7008, 35.6586]
        },
        address: "Shibuya, Tokyo",
        description: "Minimalist specialty coffee shop",
        rating: 4.7
    },
    {
        name: "Mount Takao Trail",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [139.2443, 35.6252]
        },
        address: "Hachioji, Tokyo",
        description: "Popular hiking mountain near Tokyo",
        rating: 4.5
    },

    // PARIS, FRANCE
    {
        name: "Le Jules Verne",
        category: "restaurant",
        location: {
            type: "Point",
            coordinates: [2.2945, 48.8584]
        },
        address: "Eiffel Tower, Paris",
        description: "Michelin-starred restaurant in Eiffel Tower",
        rating: 4.6
    },
    {
        name: "Louvre Museum",
        category: "historical",
        location: {
            type: "Point",
            coordinates: [2.3376, 48.8606]
        },
        address: "Rue de Rivoli, Paris",
        description: "World's largest art museum",
        rating: 4.8
    },
    {
        name: "Café de Flore",
        category: "cafe",
        location: {
            type: "Point",
            coordinates: [2.3326, 48.8543]
        },
        address: "Boulevard Saint-Germain, Paris",
        description: "Iconic Parisian cafe since 1887",
        rating: 4.4
    },
    {
        name: "Luxembourg Gardens",
        category: "trail",
        location: {
            type: "Point",
            coordinates: [2.3372, 48.8462]
        },
        address: "Luxembourg Gardens, Paris",
        description: "Beautiful park with walking paths",
        rating: 4.7
    }
];

// Connect to MongoDB and seed data
const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing places
        await Place.deleteMany({});
        console.log('🗑️  Cleared existing places');

        // Insert sample places
        const inserted = await Place.insertMany(samplePlaces);
        console.log(`✅ Inserted ${inserted.length} sample places:`);

        inserted.forEach(place => {
            console.log(`   - ${place.name} (${place.category})`);
        });

        console.log('\n✅ Database seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Error seeding database:', err.message);
        process.exit(1);
    }
};

seedDatabase();

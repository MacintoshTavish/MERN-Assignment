# MERN Location Tracker

A real-time location tracking web application built with the MERN stack (MongoDB, Express.js, React, Node.js). Features include user authentication, interactive maps, real-time location sharing, and dynamic place discovery.

**Course:** ICT 3230 Full Stack Web Development Tools
**Assignment:** IA2 Group Assignment
**Due Date:** March 6, 2026

---

## 🎯 Project Overview

Location Tracker is a full-stack web application that allows users to:
- Register and authenticate securely
- View their real-time location on an interactive map
- Discover nearby places (restaurants, cafes, historical sites, trails)
- Share location with other users in real-time
- Search for cities worldwide and explore places
- Filter places by category

---

## ✨ Features Implemented

### 🔐 Authentication System
- **User Registration** - Create account with username, email, and password
- **Secure Login** - JWT-based authentication with token persistence
- **Password Hashing** - bcrypt with 10 rounds for security
- **Protected Routes** - Middleware-based route protection
- **Auto-login** - Token stored in localStorage for session persistence

### 🗺️ Interactive Map
- **Leaflet Integration** - Professional interactive maps
- **Dark Theme UI** - Consistent matte black design throughout
- **Responsive Layout** - Collapsible sidebars for better map viewing
- **OpenStreetMap Tiles** - Free, open-source map tiles
- **Custom Controls** - Dark-themed zoom controls

### 📍 Location Features
- **GPS Tracking** - Browser Geolocation API for real-time position
- **User Location Marker** - Blue dot showing current position
- **Find My Location** - Quick button to recenter map on user
- **Location Accuracy** - Display accuracy radius in meters

### 🔍 Place Discovery
- **Seeded Demo Data** - 34 curated places across 6 cities
  - Delhi, India
  - Mumbai, India
  - Bangalore, India
  - New York, USA
  - London, UK
  - Tokyo, Japan
  - Paris, France
- **OpenStreetMap API Integration** - Fetch real places dynamically
- **Category-based Markers** - Different icons for each type:
  - 🍽️ Restaurants
  - ☕ Cafes
  - 🏛️ Historical Sites
  - 🥾 Trails
- **Place Details** - Click markers to see name, rating, address, description
- **Category Filter** - Filter places by type with live counts

### 🌍 City Search
- **Global Search** - Search any city worldwide
- **Geocoding** - Nominatim API for city coordinate lookup
- **Auto-zoom** - Automatically centers and zooms to searched city
- **Fallback Handling** - Shows demo data if API is busy

### 👥 Real-time Tracking
- **Socket.io Integration** - WebSocket-based real-time communication
- **Multi-user Support** - See other online users on the map
- **Live Location Updates** - Positions update in real-time
- **Active Users Panel** - Sidebar showing all connected users
- **User Markers** - Green dots for other users, blue for yourself
- **Connection Status** - Online/offline indicators

### 🎨 UI/UX Design
- **Professional Dark Theme** - Matte black (#1a1a1a) throughout
- **Consistent Design Language** - Login, Register, Map all match
- **Smooth Animations** - Panel transitions, hover effects
- **Responsive Controls** - Adapts when panels open/close
- **Error Handling** - User-friendly error messages
- **Loading States** - Spinners and loading indicators

---

## 🛠️ Technology Stack

### Backend
- **Node.js** (v18+) - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM with schemas
- **Socket.io** - Real-time WebSocket server
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Axios** - HTTP client for API calls
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** (v18.2) - UI library
- **React Router** - Client-side routing
- **React-Leaflet** - Leaflet maps for React
- **Leaflet** - Interactive map library
- **Socket.io-client** - WebSocket client
- **Axios** - API requests
- **Context API** - Global state management

### External APIs
- **OpenStreetMap Tiles** - Map rendering
- **Nominatim API** - City geocoding
- **Overpass API** - Place data (with fallback)

---

## 📁 Project Structure

```
MERN-assignment/
├── backend/
│   ├── config/
│   │   └── database.js              # MongoDB connection
│   ├── middleware/
│   │   └── auth.js                  # JWT verification
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   └── Place.js                 # Place schema (GeoJSON)
│   ├── routes/
│   │   ├── auth.js                  # Register/login routes
│   │   ├── places.js                # Places CRUD routes
│   │   └── overpass.js              # OpenStreetMap API proxy
│   ├── server.js                    # Main server + Socket.io
│   ├── seedPlaces.js                # Database seed script
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js            # Navigation bar
│   │   ├── context/
│   │   │   └── AuthContext.js       # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.js             # Login page
│   │   │   ├── Register.js          # Registration page
│   │   │   └── Map.js               # Main map page
│   │   ├── services/
│   │   │   └── api.js               # API client
│   │   ├── App.js                   # Router setup
│   │   ├── App.css                  # Global styles
│   │   └── index.js                 # React entry point
│   └── package.json
│
└── README.md (this file)
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** v18+ installed
- **MongoDB** installed and running
- **Git** (optional, for cloning)

### Backend Setup

```bash
# Navigate to backend directory
cd MERN-assignment/backend

# Install dependencies
npm install

# Create .env file (if not exists)
# Should contain:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/mern_location_tracker
# JWT_SECRET=your_secret_key
# JWT_EXPIRY=7d
# CLIENT_URL=http://localhost:3000

# Start MongoDB (macOS)
brew services start mongodb-community

# Seed database with sample places
npm run seed

# Start backend server
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd MERN-assignment/frontend

# Install dependencies
npm install

# Start React development server
npm start
# App runs on http://localhost:3000
```

---

## 📖 How to Use

### 1. **Register an Account**
- Go to http://localhost:3000
- Click "Create Account"
- Enter username, email, and password (min 6 chars)
- Automatically logged in after registration

### 2. **Login**
- Enter email and password
- JWT token stored in localStorage
- Redirected to map page

### 3. **Explore the Map**
- **Allow Location Access** - Browser will ask for permission
- Your location appears as a **blue dot**
- See **34 demo places** across 6 cities
- **Click markers** to view place details

### 4. **Filter Places**
- Use left sidebar to filter by category:
  - All Places
  - Restaurants
  - Cafes
  - Historical Sites
  - Trails
- Live counts update as you filter

### 5. **Search Cities**
- Enter city name in search bar (e.g., "Mumbai", "London", "Tokyo")
- Click Search
- Map centers on city
- Attempts to fetch real places from OpenStreetMap
- Falls back to demo data if API is busy

### 6. **Multi-User Tracking**
- Open second browser/incognito window
- Register different user
- Both users see each other as **green dots**
- Locations update in real-time
- View active users in right sidebar

### 7. **Map Controls**
- **Zoom Controls** - Bottom-left (+/-)
- **Find Location** - Bottom-right (📍) button
- **Toggle Panels** - Close/open left and right sidebars
- **Reset** - Return to Delhi demo data

---

## 🔌 API Endpoints

### Authentication

**POST** `/api/auth/register`
```json
Request:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "user": { "id": "...", "username": "john_doe", "email": "..." },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**POST** `/api/auth/login`
```json
Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "user": { "id": "...", "username": "john_doe", "email": "..." },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Places

**GET** `/api/places` (requires auth)
```json
Response:
{
  "success": true,
  "places": [
    {
      "_id": "...",
      "name": "Karim's Restaurant",
      "category": "restaurant",
      "location": {
        "type": "Point",
        "coordinates": [77.23, 28.6517]
      },
      "address": "...",
      "rating": 4.5
    }
  ]
}
```

**GET** `/api/places/:id` (requires auth)

**POST** `/api/places` (requires auth)

**POST** `/api/overpass/nearby` (requires auth)
```json
Request:
{
  "lat": 13.0827,
  "lon": 80.2707,
  "radius": 5000
}

Response:
{
  "success": true,
  "count": 42,
  "places": [...]
}
```

---

## 🔌 Socket.io Events

### Client → Server

**join** - User joins tracking room
```javascript
socket.emit('join', {
  username: 'john_doe',
  userId: '65abc123...'
});
```

**locationUpdate** - Send location update
```javascript
socket.emit('locationUpdate', {
  lat: 28.6139,
  lng: 77.2090,
  accuracy: 20,
  timestamp: Date.now()
});
```

### Server → Client

**currentUsers** - List of connected users
```javascript
socket.on('currentUsers', (users) => {
  // Array of user objects
});
```

**userJoined** - New user connected
```javascript
socket.on('userJoined', (user) => {
  // { socketId, username }
});
```

**userLocationUpdate** - User location changed
```javascript
socket.on('userLocationUpdate', (data) => {
  // { socketId, username, location }
});
```

**userLeft** - User disconnected
```javascript
socket.on('userLeft', (socketId) => {
  // Remove user from map
});
```

---

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique, 3-50 chars),
  email: String (unique, lowercase),
  password: String (bcrypt hashed),
  createdAt: Date
}
```

### Places Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String (restaurant|cafe|historical|trail),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude]  // GeoJSON
  },
  address: String,
  description: String,
  rating: Number (0-5),
  imageUrl: String,
  createdAt: Date
}

// Index: 2dsphere on location for geospatial queries
```

---

## 🎨 Design Decisions

### Dark Theme
- **Why:** Professional, modern look; reduces eye strain
- **Color Palette:**
  - Background: `#0a0a0a`, `#1a1a1a`, `#2a2a2a`
  - Borders: `#333`, `#444`
  - Text: `#fff`, `#999`, `#666`
  - Accent: White buttons on dark backgrounds

### Collapsible Panels
- **Why:** Maximize map viewing area
- **Implementation:** CSS transitions with React state
- **Benefit:** Better UX on smaller screens

### OpenStreetMap + Fallback
- **Why:** Free, open-source, global coverage
- **Challenge:** Rate limits and timeouts
- **Solution:** Seeded demo data as fallback
- **Benefit:** App always works, even offline

### JWT Authentication
- **Why:** Stateless, scalable, works with SPAs
- **Storage:** localStorage for persistence
- **Security:** HTTP-only would be better for production

---

## ⚠️ Known Limitations

### OpenStreetMap API
- **Rate Limited:** ~2 requests/second
- **Can Timeout:** During peak hours (504 errors)
- **Solution Implemented:** Falls back to seeded demo data
- **For Production:** Use paid API or self-hosted Overpass

### Demo Data Coverage
- Only 6 cities have seeded data
- Searching other cities relies on Overpass API
- If API fails, shows original demo data

### Location Sharing
- Currently public to all users
- **Future:** Add privacy controls (friends-only, private)

### Browser Compatibility
- Geolocation requires HTTPS in production
- WebSocket may not work on some corporate networks

---

## 🔮 Future Improvements

### High Priority
- [ ] Privacy controls (who can see your location)
- [ ] Friends system (add/remove friends)
- [ ] Persistent location history
- [ ] User profiles with avatars
- [ ] Place reviews and ratings
- [ ] Offline mode with service workers

### Medium Priority
- [ ] Search places by name
- [ ] Directions between locations
- [ ] Save favorite places
- [ ] Share location via link
- [ ] Mobile app (React Native)
- [ ] Push notifications

### Low Priority
- [ ] Dark/light theme toggle
- [ ] Multiple map styles
- [ ] Export location history
- [ ] Social features (posts, check-ins)
- [ ] Analytics dashboard

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Start MongoDB
brew services start mongodb-community

# Or run manually
mongod --config /opt/homebrew/etc/mongod.conf
```

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### Port 5000 Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change in backend/.env
PORT=5001
```

### Map Not Loading
- Check browser console for errors
- Ensure internet connection (for tiles)
- Clear browser cache and refresh
- Check if panels are covering the map

### Location Not Working
- Allow location permission in browser
- HTTPS required in production
- Check browser console for errors
- Try "Find My Location" button

### Real-time Tracking Not Working
- Check if backend is running
- Open browser console → Network → WS
- Ensure Socket.io connection is established
- Try with two different browsers

---

## 📚 Learning Outcomes

This project demonstrates understanding of:

### Frontend
- ✅ React hooks (useState, useEffect, useContext, useRef)
- ✅ React Router (BrowserRouter, Routes, protected routes)
- ✅ Context API for state management
- ✅ API integration with Axios
- ✅ WebSocket client integration
- ✅ Leaflet maps in React
- ✅ Form handling and validation
- ✅ Responsive UI design

### Backend
- ✅ Express.js server setup
- ✅ MongoDB with Mongoose ODM
- ✅ RESTful API design
- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Socket.io WebSocket server
- ✅ CORS configuration
- ✅ Environment variables
- ✅ Error handling

### Database
- ✅ MongoDB schema design
- ✅ GeoJSON for geospatial data
- ✅ 2dsphere indexes
- ✅ CRUD operations
- ✅ Database seeding

### DevOps
- ✅ Environment configuration
- ✅ Concurrent server management
- ✅ API proxy setup
- ✅ Error handling and fallbacks

---

## 📸 Screenshots

*Include screenshots of:*
- [ ] Login page
- [ ] Register page
- [ ] Map view with markers
- [ ] Filtered view (e.g., only restaurants)
- [ ] Multi-user tracking
- [ ] Place details popup
- [ ] Mobile responsive view

---

## 👨‍💻 Development

### Running in Development
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### Building for Production
```bash
# Build frontend
cd frontend
npm run build

# Serve with backend
# (Configure Express to serve static build folder)
```

---

## 📄 License

This is a college assignment project for educational purposes.

---

## 🙏 Acknowledgments

- **OpenStreetMap** - Map tiles and data
- **Nominatim** - Geocoding service
- **Leaflet** - Map library
- **Socket.io** - Real-time communication
- **MongoDB** - Database
- **React** - UI framework

---

**Built with ❤️ for ICT 3230 Full Stack Development**

*Last Updated: March 4, 2026*

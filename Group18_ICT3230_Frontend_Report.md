# MERN LOCATION TRACKER
## Real-Time Location Tracking Web Application

---

**Course:** ICT 3230 Full Stack Web Development Tools
**Assignment:** IA2 Group Assignment
**Institution:** Manipal Institute of Technology, MANIPAL
**School:** School of Computer Engineering
**Semester:** VI Semester B.Tech. (E/F/G/H/I)
**Date of Submission:** March 6, 2026

---

## 1. GROUP DETAILS

**Group Number:** 18

**Group Members:**
| S.No | Enrollment Number | Student Name |
|------|-------------------|--------------|
| 1    | 220953586         | Himanshu Yadav |
| 2    | 220953552         | Aryan P Saxena |

---

## 2. PROJECT ABSTRACT

**Location Tracker** is a comprehensive real-time location tracking web application built using the MERN stack (MongoDB, Express.js, React, Node.js). The application enables users to share their live GPS location with other authenticated users, discover nearby places of interest, and interact with an intuitive map interface.

### Purpose
The primary purpose of this application is to provide a secure, real-time location sharing platform where users can:
- Track their own location using GPS
- View other connected users' locations in real-time
- Discover nearby places (restaurants, cafes, historical sites, trails)
- Search for cities worldwide and explore local attractions
- Filter places by category for better navigation

### Core Functionalities
1. **User Authentication** - Secure registration and login using JWT tokens with bcrypt password hashing
2. **Real-time Location Tracking** - WebSocket-based live location updates using Socket.io
3. **Interactive Mapping** - Leaflet.js integration with OpenStreetMap tiles for rich map visualization
4. **Place Discovery** - Integration with OpenStreetMap Overpass API to fetch nearby points of interest
5. **Category Filtering** - Filter places by type (restaurants, cafes, historical sites, trails)
6. **Global City Search** - Nominatim geocoding API for worldwide city lookup
7. **Responsive Design** - Professional dark-themed UI with collapsible panels for optimal viewing

### Technologies Used

**Frontend:**
- React 18.2 - Component-based UI library
- React Router - Client-side routing and navigation
- React-Leaflet - Interactive map components
- Socket.io-client - Real-time WebSocket communication
- Axios - HTTP client for API requests
- Context API - Global state management
- Bootstrap/Custom CSS - Styling and responsive design

**Backend:**
- Node.js v18+ - JavaScript runtime environment
- Express.js - Web application framework
- MongoDB - NoSQL database for data persistence
- Mongoose - ODM for MongoDB with schema validation
- Socket.io - Real-time bidirectional event-based communication
- JWT (jsonwebtoken) - Stateless authentication tokens
- bcryptjs - Secure password hashing
- CORS - Cross-Origin Resource Sharing configuration

**External APIs:**
- OpenStreetMap Tiles - Map rendering
- Nominatim API - City geocoding and address lookup
- Overpass API - Real-time place data extraction

**Development Tools:**
- npm - Package management
- nodemon - Auto-restart development server
- dotenv - Environment variable management

---

## 3. HIGH-LEVEL DESIGN

### 3.1 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React Application                      │  │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────────────┐   │  │
│  │  │   Login/   │  │    Map     │  │   Components:    │   │  │
│  │  │  Register  │  │    Page    │  │   - Navbar       │   │  │
│  │  │   Pages    │  │            │  │   - Sidebars     │   │  │
│  │  └────────────┘  └────────────┘  └──────────────────┘   │  │
│  │                                                           │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │          Context API (AuthContext)                 │  │  │
│  │  │  - User state, token, authentication methods      │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS (Axios)
                              │ WebSocket (Socket.io)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      EXPRESS.JS SERVER                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Middleware Layer                       │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐               │  │
│  │  │   CORS   │  │   JSON   │  │   Auth   │               │  │
│  │  │  Config  │  │  Parser  │  │   JWT    │               │  │
│  │  └──────────┘  └──────────┘  └──────────┘               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                      API Routes                           │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐  │  │
│  │  │    /api/     │  │    /api/     │  │   /api/       │  │  │
│  │  │    auth      │  │   places     │  │  overpass     │  │  │
│  │  │  - register  │  │  - getAll    │  │  - nearby     │  │  │
│  │  │  - login     │  │  - getById   │  │               │  │  │
│  │  │              │  │  - create    │  │               │  │  │
│  │  └──────────────┘  └──────────────┘  └───────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Socket.io WebSocket Server                   │  │
│  │  Events: join, locationUpdate → userJoined,              │  │
│  │          currentUsers, userLocationUpdate, userLeft      │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Mongoose ODM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      MongoDB DATABASE                           │
│  ┌──────────────────────┐         ┌──────────────────────┐     │
│  │  Users Collection    │         │  Places Collection   │     │
│  │  ┌────────────────┐  │         │  ┌────────────────┐  │     │
│  │  │ _id            │  │         │  │ _id            │  │     │
│  │  │ username       │  │         │  │ name           │  │     │
│  │  │ email          │  │         │  │ category       │  │     │
│  │  │ password (hash)│  │         │  │ location       │  │     │
│  │  │ createdAt      │  │         │  │   (GeoJSON)    │  │     │
│  │  └────────────────┘  │         │  │ address        │  │     │
│  └──────────────────────┘         │  │ description    │  │     │
│                                    │  │ rating         │  │     │
│                                    │  └────────────────┘  │     │
│                                    │  Index: 2dsphere    │     │
│                                    └──────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘

                              │
                              │ External API Calls
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL APIs (OpenStreetMap)                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ OSM Tiles    │  │  Nominatim   │  │  Overpass API        │  │
│  │ (Map render) │  │ (Geocoding)  │  │ (Places data)        │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 Component Architecture (Frontend)

```
App (Router)
│
├── AuthProvider (Context)
│   └── Provides: user, token, isAuthenticated, login, logout
│
├── Route: "/" → Login Page
│   └── Components: Login form, validation, API integration
│
├── Route: "/register" → Register Page
│   └── Components: Registration form, validation, auto-login
│
└── Route: "/map" → Map Page (Protected)
    ├── Navbar Component
    │   └── Username display, Logout button
    │
    ├── Left Sidebar (Collapsible)
    │   ├── City Search Form
    │   └── Category Filter Panel
    │       ├── All Places
    │       ├── Restaurants
    │       ├── Cafes
    │       ├── Historical Sites
    │       └── Trails
    │
    ├── Map Container (Leaflet)
    │   ├── MapContainer
    │   │   └── TileLayer (OpenStreetMap)
    │   ├── User Location Marker (Blue)
    │   ├── Other Users Markers (Green)
    │   ├── Place Markers (By Category)
    │   │   └── Popup with place details
    │   ├── Zoom Controls (Bottom-left)
    │   └── InvalidateMapSize Component
    │
    ├── Right Sidebar (Collapsible)
    │   └── Active Users Panel
    │       └── List of connected users
    │
    ├── Find Location Button (Bottom-right)
    │   └── Centers map on user's GPS position
    │
    └── Error Message Display
        └── Auto-dismissing error notifications
```

### 3.3 Data Flow Diagram

```
┌──────────────┐
│    User      │
└──────┬───────┘
       │
       │ 1. Register/Login
       ▼
┌──────────────────────────────┐
│   Authentication Service     │
│  - Validate credentials      │
│  - Hash password (bcrypt)    │
│  - Generate JWT token        │
└──────────────┬───────────────┘
               │
               │ 2. Store token in localStorage
               ▼
┌──────────────────────────────┐
│      AuthContext (React)     │
│  - Persist authentication    │
│  - Provide user state        │
└──────────────┬───────────────┘
               │
               │ 3. Navigate to Map
               ▼
┌──────────────────────────────┐
│        Map Component         │
│  - Request GPS location      │
│  - Connect to Socket.io      │
│  - Fetch places from DB      │
└──────────────┬───────────────┘
               │
               ├────────────────────┬──────────────────────┐
               │                    │                      │
               │ 4. GPS Update      │ 5. Fetch Places     │ 6. Socket Events
               ▼                    ▼                      ▼
┌────────────────────┐  ┌──────────────────┐  ┌──────────────────────┐
│ Browser Geolocation│  │  Places API      │  │  Socket.io Server    │
│   watchPosition    │  │  /api/places     │  │  - join              │
└────────┬───────────┘  └────────┬─────────┘  │  - locationUpdate    │
         │                       │             │  - userJoined        │
         │                       │             │  - currentUsers      │
         │ 7. Emit location      │ 8. Places  │  - userLocationUpdate│
         ▼                       ▼             └──────────┬───────────┘
┌────────────────────────────────────────────────────────▼───────────┐
│                    Update Map State (React)                        │
│  - setUserLocation          - setPlaces         - setOtherUsers    │
└────────────────────────────────┬───────────────────────────────────┘
                                 │
                                 │ 9. Re-render
                                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        Leaflet Map Display                          │
│  - User marker (blue)    - Place markers    - Other users (green)  │
└─────────────────────────────────────────────────────────────────────┘
```

### 3.4 Database Schema Design

**Users Collection:**
```javascript
{
  _id: ObjectId,
  username: String (unique, 3-50 chars),
  email: String (unique, lowercase),
  password: String (bcrypt hashed),
  createdAt: Date (default: Date.now)
}
```

**Places Collection:**
```javascript
{
  _id: ObjectId,
  name: String (required),
  category: String (enum: ['restaurant', 'cafe', 'historical', 'trail']),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude]  // GeoJSON format
  },
  address: String,
  description: String,
  rating: Number (0-5),
  imageUrl: String,
  createdAt: Date (default: Date.now)
}

// Index: location field with 2dsphere for geospatial queries
```

---

## 4. COMPONENTS/CONCEPTS USED

| **Component/Concept** | **Technology** | **Purpose** |
|----------------------|----------------|-------------|
| **React Functional Components** | React 18.2 | Building modular, reusable UI components (Login, Register, Map, Navbar) |
| **React Hooks** | useState, useEffect, useContext, useRef | Managing component state, side effects, global context, and DOM references |
| **React Router** | react-router-dom v6 | Client-side routing with protected routes for authenticated pages |
| **Context API** | React Context | Global authentication state management across components |
| **JWT Authentication** | jsonwebtoken | Stateless token-based authentication for secure API access |
| **bcrypt Hashing** | bcryptjs | Secure password hashing with salt rounds for user credential protection |
| **Express.js Middleware** | Express | Request validation, JSON parsing, CORS handling, JWT verification |
| **Mongoose ODM** | Mongoose | Object Document Mapping for MongoDB with schema validation |
| **GeoJSON** | MongoDB 2dsphere | Storing geographic coordinates in standardized format |
| **Geospatial Indexing** | MongoDB 2dsphere index | Efficient location-based queries for nearby places |
| **Socket.io** | Socket.io v4 | Real-time bidirectional WebSocket communication for live location updates |
| **Leaflet Maps** | Leaflet.js + React-Leaflet | Interactive map rendering with markers, popups, and custom controls |
| **OpenStreetMap Tiles** | OSM API | Free, open-source map tile rendering |
| **Nominatim Geocoding** | Nominatim API | Converting city names to geographic coordinates |
| **Overpass API** | Overpass Turbo | Querying OpenStreetMap database for nearby points of interest |
| **Axios HTTP Client** | Axios | Making HTTP requests to backend APIs and external services |
| **Browser Geolocation API** | navigator.geolocation | Accessing user's GPS location through browser |
| **LocalStorage** | Web Storage API | Persisting JWT tokens for session management |
| **Responsive Design** | CSS3 + Custom Styling | Collapsible panels, dark theme, mobile-friendly layout |
| **Environmental Variables** | dotenv | Secure configuration management (MongoDB URI, JWT secrets) |
| **Error Handling** | Try-Catch, Fallbacks | Graceful degradation when external APIs fail |
| **CORS Configuration** | cors middleware | Allowing cross-origin requests between frontend and backend |
| **Protected Routes** | Custom HOC | Restricting access to map page for authenticated users only |
| **Form Validation** | React state + HTML5 | Client-side validation for registration and login forms |
| **Custom Markers** | Leaflet Icons | Category-specific colored markers for different place types |
| **Database Seeding** | Custom script | Pre-populating database with demo places across multiple cities |
| **Real-time Events** | Socket.io events | join, locationUpdate, userJoined, currentUsers, userLocationUpdate, userLeft |
| **Auto-dismiss Notifications** | setTimeout | Temporary error messages that disappear after 5 seconds |

---

## 5. SCREENSHOTS AND DESCRIPTIONS

### 5.1 Login Page
![Login Page](screenshots/1-login.png)

**Description:**
The login page features a professional dark-themed interface with matte black background (#0a0a0a). Users enter their email and password credentials to access the application. The page includes:
- Centered login card with subtle border (#333)
- Input fields with focus states (white border on focus)
- White submit button with hover effects
- Link to registration page for new users
- Error message display for invalid credentials
- Responsive layout adapting to all screen sizes

**Key Features:**
- JWT token stored in localStorage upon successful login
- Form validation for email format and required fields
- Loading state during authentication process
- Auto-redirect to map page after login

---

### 5.2 Registration Page
![Registration Page](screenshots/2-register.png)

**Description:**
The registration page allows new users to create accounts with the same dark theme consistency. The form includes:
- Username field (minimum 3 characters)
- Email field with HTML5 validation
- Password field (minimum 6 characters)
- Confirm password field with matching validation
- Clear error messages for validation failures
- Auto-login feature after successful registration

**Key Features:**
- Real-time form validation
- Password strength requirement (6+ characters)
- Duplicate username/email detection
- Secure password hashing on backend (bcrypt with 10 rounds)
- Immediate navigation to map after account creation

---

### 5.3 Main Map View - Full Interface
![Map View](screenshots/3-map-view.png)

**Description:**
The main map interface showcases the complete location tracking system with three main sections:

**Left Sidebar (City Search & Filter Panel):**
- City search bar with submit button
- Category filter buttons: All, Restaurants, Cafes, Historical, Trails
- Live count of places per category
- Minimize/maximize toggle button

**Central Map Area:**
- Leaflet interactive map with OpenStreetMap tiles
- Blue marker indicating user's current GPS location
- Multiple colored markers for different place categories:
  - 🍽️ Red markers for restaurants
  - ☕ Purple markers for cafes
  - 🏛️ Orange markers for historical sites
  - 🥾 Green markers for trails
- Zoom controls (bottom-left corner)
- Find My Location button (bottom-right)
- Dark-themed zoom controls matching overall design

**Right Sidebar (Active Users Panel):**
- List of currently connected users
- Green status dots indicating online status
- Collapsible panel for better map viewing
- Real-time updates when users join/leave

---

### 5.4 Place Details Popup
![Place Popup](screenshots/4-place-popup.png)

**Description:**
When clicking on any place marker, a popup displays detailed information:
- Place name in bold heading
- Category badge (color-coded by type)
- Star rating (out of 5)
- Full address
- Brief description
- Clean white popup with shadow for visibility

**Key Features:**
- Auto-centers map on clicked marker
- Closes when clicking elsewhere or another marker
- Responsive content layout
- Smooth fade-in animation

---

### 5.5 Category Filtering
![Category Filter](screenshots/5-category-filter.png)

**Description:**
Shows the category filtering functionality in action:
- Active filter highlighted with white background
- Filtered markers displayed on map
- Inactive category markers hidden
- Live count update (e.g., "Restaurants (12)")
- Quick toggle between categories

**Key Features:**
- Instant filtering without API calls
- "All Places" option to show everything
- Visual feedback for active filter
- Count badges for each category

---

### 5.6 City Search Results
![City Search](screenshots/6-city-search.png)

**Description:**
Displays results after searching for a city (e.g., "Mumbai", "Tokyo"):
- Map automatically centers on searched city
- Zoom level adjusts for optimal viewing
- Attempts to fetch real places from OpenStreetMap
- Fallback to demo data if API is unavailable
- Error notification for failed searches

**Key Features:**
- Global city search using Nominatim geocoding
- Smooth map panning animation
- Integration with Overpass API for live place data
- Graceful degradation when APIs timeout

---

### 5.7 Multi-User Real-Time Tracking
![Multi-User Tracking](screenshots/7-multi-user.png)

**Description:**
Demonstrates the real-time location sharing feature with multiple users:
- Current user shown as blue marker
- Other connected users shown as green markers
- Each user's username displayed in right sidebar
- Live position updates without page refresh
- WebSocket connection status indicator

**Key Features:**
- Sub-second location update latency
- Automatic user removal when disconnected
- Smooth marker transitions when users move
- Scalable to handle multiple concurrent users

---

### 5.8 Responsive Collapsed View
![Collapsed Panels](screenshots/8-collapsed-view.png)

**Description:**
Shows the interface with both sidebars minimized for maximum map viewing area:
- Left and right panels collapsed to edge
- Map automatically expands to fill space
- Zoom controls remain accessible
- Location button stays visible
- Re-open buttons on panel edges

**Key Features:**
- Smooth CSS transitions for panel collapse/expand
- Map.invalidateSize() called to resize Leaflet canvas
- Better experience on smaller screens
- Toggle buttons with rotate animation

---

## 6. DETAILS OF INDIVIDUAL CONTRIBUTIONS

### 6.1 Himanshu Yadav (220953586) - 60% Contribution

**Backend Development:**
- Designed and implemented complete Express.js server architecture
- Created authentication system with JWT and bcrypt password hashing
- Developed RESTful API endpoints for authentication (/api/auth) and places (/api/places)
- Implemented Socket.io WebSocket server for real-time location tracking
- Configured MongoDB connection and Mongoose schemas (User, Place)
- Created database seeding script with 34 places across 6 cities
- Integrated OpenStreetMap Overpass API proxy route (/api/overpass/nearby)
- Set up CORS configuration and authentication middleware
- Implemented GeoJSON schema and 2dsphere geospatial indexing

**Frontend Development:**
- Built complete Map.js component with Leaflet integration
- Implemented real-time GPS tracking using Browser Geolocation API
- Created Socket.io client for live location sharing
- Developed category filtering system for places
- Implemented city search with Nominatim API integration
- Created collapsible sidebar panels with smooth animations
- Designed dark theme UI/UX (#1a1a1a matte black throughout)
- Built InvalidateMapSize component for dynamic map resizing
- Implemented error handling with fallback to seeded data

**Project Documentation:**
- Created comprehensive README.md (663 lines) documenting entire project
- Wrote assignment report with architecture diagrams and component descriptions
- Documented API endpoints, Socket.io events, and database schemas

**Testing & Debugging:**
- Fixed map resizing issues when panels collapse
- Resolved API timeout issues with proper error handling
- Debugged real-time location sync across multiple users
- Ensured UI consistency across all components

---

### 6.2 Aryan P Saxena (220953552) - 40% Contribution

**Frontend Development:**
- Designed and implemented Login.js page with dark theme
- Created Register.js page with form validation
- Built Navbar component with authentication state display
- Developed AuthContext for global state management
- Implemented React Router with protected route configuration
- Created App.js with routing structure and ProtectedRoute HOC
- Styled all authentication pages with consistent dark theme
- Implemented form validation for registration (password matching, length checks)

**UI/UX Design:**
- Contributed to overall dark theme design language
- Designed input field styling with focus states
- Created error message display components
- Implemented loading states for forms
- Designed responsive layout for authentication pages
- Added hover effects and transitions for buttons

**Frontend Integration:**
- Integrated Axios API client (services/api.js)
- Connected authentication forms to backend APIs
- Implemented localStorage token persistence
- Set up auto-login after registration
- Configured Bootstrap CSS and Leaflet CSS imports
- Created index.js entry point with AuthProvider wrapper

**Testing & Quality Assurance:**
- Tested user registration and login flows
- Verified JWT token storage and retrieval
- Tested protected route functionality
- Ensured responsive design across different screen sizes
- Validated form error handling and user feedback

**Collaboration:**
- Coordinated with backend team for API contract definition
- Assisted in debugging authentication issues
- Provided feedback on UI/UX improvements
- Helped with project documentation and report preparation

---

## 7. CONCLUSION

The **MERN Location Tracker** application successfully demonstrates a comprehensive full-stack web development implementation using modern technologies and best practices. Through this project, we have achieved the following outcomes:

### Technical Achievements:
1. **Full-Stack Integration:** Seamless integration of MongoDB, Express.js, React, and Node.js to create a cohesive web application
2. **Real-Time Communication:** Implemented WebSocket-based location sharing using Socket.io for instant updates
3. **Secure Authentication:** JWT-based authentication with bcrypt password hashing ensures user data security
4. **Geospatial Functionality:** Leveraged MongoDB's geospatial capabilities with GeoJSON and 2dsphere indexes for location-based queries
5. **External API Integration:** Successfully integrated OpenStreetMap ecosystem (Nominatim, Overpass) for dynamic place discovery
6. **Professional UI/UX:** Designed a dark-themed, responsive interface with collapsible panels and smooth animations
7. **Error Handling:** Implemented robust error handling with fallback mechanisms for API failures

### Learning Outcomes:
- Gained hands-on experience with React hooks (useState, useEffect, useContext, useRef)
- Understood the importance of state management and global context in large applications
- Learned to work with WebSocket technology for bi-directional real-time communication
- Mastered RESTful API design and implementation with Express.js
- Developed skills in working with NoSQL databases and geospatial data
- Understood the importance of user authentication and authorization in web applications
- Learned to integrate third-party APIs and handle rate limiting/failures gracefully

### Challenges Overcome:
- **Map Resizing:** Resolved Leaflet map not expanding when panels collapse by implementing custom invalidation logic
- **API Rate Limiting:** Addressed OpenStreetMap Overpass API timeouts by implementing fallback to seeded data
- **Real-Time Sync:** Ensured smooth user location updates without performance degradation
- **UI Consistency:** Maintained design coherence across all pages (Login, Register, Map)

### Future Enhancements:
While the current implementation is fully functional, potential improvements include:
- Privacy controls for location sharing (friends-only, private modes)
- Persistent location history and analytics
- User profiles with avatars and customization
- Place reviews and ratings by users
- Offline mode with service workers
- Mobile application using React Native

### Conclusion:
This project has provided invaluable experience in building a production-ready full-stack application. We successfully implemented all core requirements of the assignment while adding additional features like multi-user tracking, category filtering, and global city search. The application demonstrates proficiency in modern web development tools and frameworks, making it a comprehensive showcase of full-stack capabilities.

The MERN Location Tracker stands as a testament to our understanding of the complete web development lifecycle—from database design and backend API development to frontend UI implementation and deployment considerations.

---

**End of Report**

**File Naming Convention:**
- Report: `Group18_ICT3230_Frontend_Report.pdf`
- Source Code: `Group18_ICT3230_Frontend_Code.zip`

**Submission Date:** March 6, 2026
**Submission Time:** Before 5:00 PM
**Platform:** LMS (Learning Management System)

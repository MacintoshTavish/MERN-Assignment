# MERN LOCATION TRACKER
## Real-Time Location Tracking Web Application

**Course:** ICT 3230 Full Stack Web Development Tools | **Assignment:** IA2 Group Assignment
**Institution:** Manipal Institute of Technology, MANIPAL | **School:** School of Computer Engineering
**Date of Submission:** March 6, 2026

---

## 1. GROUP DETAILS

**Group Number:** 18

| S.No | Enrollment Number | Student Name |
|------|-------------------|--------------|
| 1    | 220953586         | Himanshu Yadav |
| 2    | 220953552         | Aryan P Saxena |

---

## 2. PROJECT ABSTRACT

**Location Tracker** is a real-time location tracking web application built using the MERN stack (MongoDB, Express.js, React, Node.js). The application enables users to share their live GPS location, discover nearby places, and interact with an intuitive map interface.

### Core Functionalities
- **Secure Authentication** - JWT-based login/registration with bcrypt password hashing
- **Real-time Location Tracking** - WebSocket-based live updates using Socket.io
- **Interactive Mapping** - Leaflet.js with OpenStreetMap tiles
- **Place Discovery** - Integration with OpenStreetMap Overpass API for nearby POIs
- **Category Filtering** - Filter places by type (restaurants, cafes, historical sites, trails)
- **Global City Search** - Nominatim geocoding API for worldwide city lookup
- **Responsive Dark Theme** - Professional UI with collapsible panels

### Technologies Used
**Frontend:** React 18.2, React Router, React-Leaflet, Socket.io-client, Axios, Context API
**Backend:** Node.js, Express.js, MongoDB, Mongoose, Socket.io, JWT, bcryptjs, CORS
**External APIs:** OpenStreetMap Tiles, Nominatim API, Overpass API

---

## 3. HIGH-LEVEL DESIGN

### System Architecture
```
┌─────────────────────────────────────────────────────┐
│             React Client (Browser)                  │
│  ┌────────────┐  ┌─────────┐  ┌─────────────────┐  │
│  │ Login/Reg  │  │ Map Page│  │ Components      │  │
│  └────────────┘  └─────────┘  │ - Navbar        │  │
│                                 │ - Sidebars      │  │
│  ┌──────────────────────────────┴─────────────────┐ │
│  │     AuthContext (Global State)                 │ │
│  └────────────────────────────────────────────────┘ │
└──────────────────┬────────────────┬─────────────────┘
                   │ HTTP (Axios)   │ WebSocket
                   │                │ (Socket.io)
┌──────────────────▼────────────────▼─────────────────┐
│            Express.js Server (Port 5000)            │
│  ┌─────────────────────────────────────────────┐   │
│  │ Middleware: CORS, JSON Parser, Auth (JWT)   │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ Routes: /api/auth, /api/places, /api/overpass│  │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ Socket.io: join, locationUpdate events      │   │
│  └─────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────┘
                   │ Mongoose ODM
┌──────────────────▼──────────────────────────────────┐
│         MongoDB Database (Local)                    │
│  ┌────────────────┐        ┌─────────────────┐     │
│  │ Users          │        │ Places (GeoJSON)│     │
│  │ - username     │        │ - name          │     │
│  │ - email        │        │ - category      │     │
│  │ - password     │        │ - location      │     │
│  └────────────────┘        │ - rating        │     │
│                            └─────────────────┘     │
└─────────────────────────────────────────────────────┘
```

---

## 4. COMPONENTS/CONCEPTS USED

| Component/Concept | Technology | Purpose |
|-------------------|------------|---------|
| **React Components** | React 18.2 | Modular UI (Login, Register, Map, Navbar) |
| **React Hooks** | useState, useEffect, useContext, useRef | State, side effects, context, DOM refs |
| **React Router** | react-router-dom v6 | Client-side routing with protected routes |
| **Context API** | React Context | Global authentication state |
| **JWT Authentication** | jsonwebtoken | Stateless token-based auth |
| **Password Hashing** | bcryptjs | Secure credential storage (10 rounds) |
| **Express Middleware** | Express | Request validation, CORS, JWT verification |
| **Mongoose ODM** | Mongoose | MongoDB schema validation |
| **GeoJSON** | MongoDB 2dsphere | Geographic coordinates storage |
| **Socket.io** | Socket.io v4 | Real-time bidirectional communication |
| **Leaflet Maps** | Leaflet.js + React-Leaflet | Interactive maps with markers |
| **OSM Integration** | Nominatim + Overpass | Geocoding + place data |
| **Geolocation API** | Browser API | GPS location access |
| **LocalStorage** | Web Storage | JWT token persistence |

---

## 5. SCREENSHOTS AND DESCRIPTIONS

### 5.1 Login Page
![Login](screenshots/1-login.png)

Professional dark-themed login interface with matte black background. Features email/password authentication, error handling, and JWT token storage.

### 5.2 Registration Page
![Register](screenshots/2-register.png)

User registration with username, email, password fields. Includes form validation, password confirmation, and auto-login after account creation.

### 5.3 Main Map View
![Map View](screenshots/3-map-view.png)

Complete interface showing left sidebar (city search + category filters), central Leaflet map with place markers, and right sidebar (active users panel).

### 5.4 Place Details Popup
![Place Popup](screenshots/4-place-popup.png)

Detailed place information displayed on marker click, showing name, category, rating, address, and description.

### 5.5 Category Filtering
![Category Filter](screenshots/5-category-filter.png)

Live filtering by place type (restaurants, cafes, historical sites, trails) with instant marker updates and live counts.

### 5.6 City Search Results
![City Search](screenshots/6-city-search.png)

Global city search using Nominatim geocoding API with automatic map centering and OpenStreetMap place data integration.

### 5.7 Multi-User Real-Time Tracking
![Multi-User](screenshots/7-multi-user.png)

WebSocket-based real-time location sharing showing multiple connected users with green markers and active users panel.

### 5.8 Collapsed View
![Collapsed](screenshots/8-collapsed-view.png)

Responsive design with collapsible sidebars for maximum map viewing area, featuring smooth CSS transitions.

---

## 6. INDIVIDUAL CONTRIBUTIONS

### Himanshu Yadav (220953586) - 60%
**Backend:** Express server, authentication system (JWT + bcrypt), REST APIs (/api/auth, /api/places, /api/overpass), Socket.io server, MongoDB schemas, database seeding (34 places across 6 cities), GeoJSON + geospatial indexing
**Frontend:** Map.js component, Leaflet integration, GPS tracking, Socket.io client, category filtering, city search, collapsible panels, dark theme UI, InvalidateMapSize component, error handling
**Documentation:** README.md (663 lines), assignment report, architecture diagrams, API documentation

### Aryan P Saxena (220953552) - 40%
**Frontend:** Login.js, Register.js, Navbar component, AuthContext, React Router setup, ProtectedRoute HOC, form validation, dark theme design, input styling, error messages, loading states, responsive layouts
**Integration:** Axios API client, authentication API integration, localStorage token persistence, auto-login, Bootstrap/Leaflet CSS configuration, index.js entry point
**Testing:** User flows, JWT verification, protected routes, responsive design, form validation, collaboration on debugging

---

## 7. CONCLUSION

The MERN Location Tracker successfully demonstrates full-stack development proficiency with modern technologies. Key achievements include secure JWT authentication, real-time WebSocket communication, geospatial database queries, and professional UI/UX design.

**Technical Achievements:**
- Seamless MERN stack integration
- Real-time location sharing with Socket.io
- MongoDB geospatial capabilities (GeoJSON + 2dsphere indexes)
- External API integration (OpenStreetMap ecosystem)
- Robust error handling with fallback mechanisms

**Learning Outcomes:**
- React hooks and global state management
- RESTful API design and implementation
- WebSocket technology for bi-directional communication
- NoSQL databases and geospatial data handling
- Authentication/authorization best practices

**Challenges Overcome:**
- Map resizing issues (Leaflet invalidateSize logic)
- API rate limiting (fallback to seeded data)
- Real-time synchronization across multiple users
- Consistent dark theme UI design

This project demonstrates comprehensive understanding of the complete web development lifecycle—from database design to frontend implementation.

---

**Submission Files:**
- Report: `Group18_ICT3230_Frontend_Report.pdf`
- Source Code: `Group18_ICT3230_Frontend_Code.zip`

**Submission Deadline:** March 6, 2026, 5:00 PM via LMS

# MERN Assignment - TODO List

**Deadline:** March 6, 2026 (5:00 PM)

---

## ✅ Completed

### Backend
- [x] MongoDB connection setup
- [x] User model (Mongoose schema)
- [x] Place model (Mongoose schema with GeoJSON)
- [x] Auth routes (register, login)
- [x] Places routes (CRUD)
- [x] JWT middleware
- [x] Socket.io server for real-time tracking
- [x] Main server file with WebSocket handling

### Frontend
- [x] package.json with dependencies
- [x] AuthContext for state management
- [x] API service with Axios
- [x] Login page component

---

## 🚧 In Progress / To Do

### Frontend Pages (Priority 1)
- [ ] **src/index.js** - React entry point
- [ ] **src/App.js** - Router setup and main app
- [ ] **src/pages/Register.js** - Registration form
- [ ] **src/pages/Map.js** - Main map page with real-time tracking

### Frontend Components (Priority 2)
- [ ] **src/components/Navbar.js** - Navigation bar with logout
- [ ] **src/components/MapComponent.js** - Leaflet map wrapper
- [ ] **src/components/PlaceMarker.js** - Markers for restaurants/places
- [ ] **src/components/UserMarker.js** - Markers for tracked users
- [ ] **src/components/PlaceDetails.js** - Modal/popup for place info

### Styling (Priority 3)
- [ ] **src/App.css** - Global styles
- [ ] Map container styling (full viewport height)
- [ ] Responsive design for mobile
- [ ] Custom marker icons/colors

### Features (Priority 4)
- [ ] GPS location tracking (browser geolocation API)
- [ ] Socket.io connection from frontend
- [ ] Real-time location broadcasting
- [ ] Display other users' locations on map
- [ ] Click marker to see place details
- [ ] User list sidebar (optional)

### Testing (Priority 5)
- [ ] Test user registration
- [ ] Test user login
- [ ] Test JWT token persistence
- [ ] Test map display
- [ ] Test place markers
- [ ] Test real-time tracking with 2+ users
- [ ] Test logout functionality

### Database Setup (Priority 6)
- [ ] Install MongoDB (if not already)
- [ ] Start MongoDB service
- [ ] Seed sample places data (5-10 markers)
- [ ] Test MongoDB connection

### Documentation (For Report)
- [ ] Take screenshot: Login page
- [ ] Take screenshot: Register page
- [ ] Take screenshot: Map with markers
- [ ] Take screenshot: Multiple users tracking
- [ ] Create architecture diagram
- [ ] Create components table
- [ ] Write project abstract
- [ ] Write conclusion
- [ ] Document individual contributions

### Submission Prep
- [ ] Remove node_modules folders
- [ ] Create .gitignore (exclude node_modules, .env)
- [ ] Test installation from scratch
- [ ] Create report PDF (max 5 pages)
- [ ] Create source code ZIP
- [ ] File naming:
  - Report: `Groupname_ICT3230_Frontend_Report.pdf`
  - Code: `Groupname_ICT3230_Frontend_Code.zip`

---

## Quick Start Checklist

### Session 1 (Next - 2 hours)
1. Create src/index.js and src/App.js
2. Create Register page
3. Set up React Router
4. Test login and register flow

### Session 2 (2-3 hours)
1. Create Map page with Leaflet
2. Add place markers
3. Implement GPS tracking
4. Display user's location

### Session 3 (2 hours)
1. Integrate Socket.io client
2. Real-time user tracking
3. Display other users on map
4. Test with multiple browsers

### Session 4 (1-2 hours)
1. Styling and polish
2. Add sample places to database
3. Test all features
4. Fix bugs

### Session 5 (1 hour)
1. Take screenshots
2. Write report
3. Prepare submission files
4. Final testing

---

## Priority Order

**Today (If Continuing):**
1. index.js + App.js (30 min)
2. Register page (30 min)
3. Map page basic setup (1 hour)

**Tomorrow:**
1. Leaflet map display (1 hour)
2. Place markers (1 hour)
3. GPS tracking (30 min)
4. Socket.io integration (1 hour)

**Day 3:**
1. Real-time tracking (1 hour)
2. Styling (1 hour)
3. Testing (1 hour)

**Day 4:**
1. Documentation (1 hour)
2. Screenshots (30 min)
3. Report writing (1 hour)
4. Submission prep (30 min)

---

## Critical Path (Minimum Viable Product)

For basic submission:
1. Login page ✅
2. Register page ⏸️
3. Map page with static markers ⏸️
4. Basic GPS tracking ⏸️

For full marks:
5. Real-time tracking (Socket.io)
6. Place details popup
7. Clean UI/styling
8. Comprehensive report

---

## Dependencies Installation Commands

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### MongoDB
```bash
# macOS (Homebrew)
brew install mongodb-community
brew services start mongodb-community

# Check if running
mongosh
```

---

## Quick Commands Reference

### Start Backend
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

### Start Frontend
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

### Start MongoDB
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

---

**Last Updated:** February 25, 2026

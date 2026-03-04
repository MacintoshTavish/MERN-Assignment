const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const authRoutes = require('./routes/auth');
const placesRoutes = require('./routes/places');
const overpassRoutes = require('./routes/overpass');

// Initialize Express
const app = express();
const server = http.createServer(app);

// Initialize Socket.io for real-time tracking
const io = socketIO(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:3000',
        methods: ['GET', 'POST']
    }
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000'
}));
app.use(express.json());

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/places', placesRoutes);
app.use('/api/overpass', overpassRoutes);

// Store connected users for real-time tracking
const connectedUsers = new Map();

// Socket.io for real-time location updates
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // User joins with their info
    socket.on('join', (userData) => {
        connectedUsers.set(socket.id, {
            socketId: socket.id,
            username: userData.username,
            userId: userData.userId,
            location: null
        });

        console.log(`${userData.username} joined`);

        // Send current users to the new user
        const users = Array.from(connectedUsers.values());
        socket.emit('currentUsers', users);

        // Notify others about new user
        socket.broadcast.emit('userJoined', {
            socketId: socket.id,
            username: userData.username
        });
    });

    // Location update
    socket.on('locationUpdate', (location) => {
        const user = connectedUsers.get(socket.id);

        if (user) {
            user.location = location;

            // Broadcast location to all other users
            io.emit('userLocationUpdate', {
                socketId: socket.id,
                username: user.username,
                location: location
            });
        }
    });

    // Disconnect
    socket.on('disconnect', () => {
        const user = connectedUsers.get(socket.id);

        if (user) {
            console.log(`${user.username} disconnected`);
            connectedUsers.delete(socket.id);

            // Notify others about user leaving
            io.emit('userLeft', socket.id);
        }
    });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log('=================================');
    console.log(`MERN Location Tracker Server`);
    console.log(`Port: ${PORT}`);
    console.log(`MongoDB: ${process.env.MONGODB_URI}`);
    console.log('=================================');
});
